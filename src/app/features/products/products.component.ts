import { DOCUMENT, NgOptimizedImage } from "@angular/common";
import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import {
  CdkVirtualScrollViewport,
  ScrollingModule,
} from "@angular/cdk/scrolling";
import {
  animationFrameScheduler,
  filter,
  observeOn,
  startWith,
  Subscription,
  take,
} from "rxjs";
import { ProductPageStore } from "../../data/products/product-page.store";
import { type Product } from "../../domain/products/product.model";
import { ProductsFacade } from "./products.facade";

@Component({
  selector: "app-products",
  imports: [NgOptimizedImage, ScrollingModule],
  providers: [ProductPageStore, ProductsFacade],
  templateUrl: "./products.component.html",
  styleUrl: "./products.component.scss",
})
export class ProductsComponent {
  readonly catalog = inject(ProductsFacade);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly productItemSize = signal(this.getProductItemSize());

  private viewport?: CdkVirtualScrollViewport;
  private rangeSubscription?: Subscription;

  @ViewChild(CdkVirtualScrollViewport)
  private set catalogViewport(viewport: CdkVirtualScrollViewport | undefined) {
    this.rangeSubscription?.unsubscribe();
    this.viewport = viewport;
    if (viewport && this.catalog.catalogMode === "paged") {
      this.rangeSubscription = viewport.renderedRangeStream.pipe(
        startWith(viewport.getRenderedRange()),
        observeOn(animationFrameScheduler),
        takeUntilDestroyed(this.destroyRef),
      ).subscribe(range => {
        this.catalog.loadRange(range.start, range.end);
      });
    }
  }

  @ViewChild("rootFontProbe", { static: true })
  private rootFontProbe!: ElementRef<HTMLElement>;

  private pendingFocus?: Subscription;
  private focusVersion = 0;

  constructor() {
    afterNextRender(() => this.observeRootFontSize());
    this.destroyRef.onDestroy(() => this.cancelPendingFocus());
  }

  protected trackProductById(index: number, product: Product | undefined): string {
    return product?.id ?? `placeholder-${index}`;
  }

  updateSearchQuery(query: string): void {
    this.cancelPendingFocus();
    this.catalog.updateSearchQuery(query);
    this.viewport?.scrollToIndex(0);
  }

  updateCategory(category: string): void {
    this.cancelPendingFocus();
    this.catalog.updateCategory(category);
    this.viewport?.scrollToIndex(0);
  }

  protected clearFilters(): void {
    this.cancelPendingFocus();
    this.catalog.clearFilters();
    this.viewport?.scrollToIndex(0);
  }

  private cancelPendingFocus(): void {
    this.pendingFocus?.unsubscribe();
    this.focusVersion++;
  }

  onProductKeydown(event: KeyboardEvent, index: number): void {
    if (event.key !== "Tab" || !this.viewport) return;

    const range = this.viewport.getRenderedRange();
    const direction = event.shiftKey ? -1 : 1;
    const products = this.catalog.products();
    let nextIndex = index + direction;
    while (nextIndex >= 0 && nextIndex < products.length && products[nextIndex]?.stock === 0) {
      nextIndex += direction;
    }

    if (nextIndex < 0 || nextIndex >= products.length) return;
    if (products[nextIndex] && nextIndex >= range.start && nextIndex < range.end) return;

    event.preventDefault();
    this.cancelPendingFocus();
    void this.focusProduct(nextIndex, direction, this.viewport, this.document.activeElement, this.focusVersion);
  }

  private async focusProduct(
    index: number, direction: number, viewport: CdkVirtualScrollViewport,
    source: Element | null, version: number,
  ): Promise<void> {
    const isCurrent = () => this.focusVersion === version && this.viewport === viewport &&
      (this.document.activeElement === source || this.document.activeElement === this.document.body);

    let nextIndex = index;
    while (nextIndex >= 0 && nextIndex < this.catalog.products().length) {
      if (!isCurrent()) return;
      const product = this.catalog.products()[nextIndex] ??
        await this.catalog.ensureIndex(nextIndex);
      if (!isCurrent() || !product) return;
      if (product.stock > 0) break;
      nextIndex += direction;
    }
    if (nextIndex < 0 || nextIndex >= this.catalog.products().length) return;

    this.pendingFocus = viewport.renderedRangeStream.pipe(
      startWith(viewport.getRenderedRange()),
      filter(range => nextIndex >= range.start && nextIndex < range.end),
      take(1),
      observeOn(animationFrameScheduler),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(() => {
      if (!isCurrent()) return;
      viewport.elementRef.nativeElement.querySelector<HTMLButtonElement>(
        `[data-product-index="${nextIndex}"] button:not(:disabled)`,
      )?.focus();
    });
    viewport.scrollToIndex(nextIndex);
  }

  private getProductItemSize(): number {
    const rootFontSize = Number.parseFloat(
      this.document.defaultView?.getComputedStyle(this.document.documentElement)
        .fontSize ?? "16px",
    );
    const textScale = rootFontSize / 16;
    return Math.max(176, Math.round(176 * textScale + 16 * (textScale - 1)));
  }

  private observeRootFontSize(): void {
    const window = this.document.defaultView;
    if (!window) return;

    const resizeObserver = new window.ResizeObserver(() => {
      this.productItemSize.set(this.getProductItemSize());
    });
    resizeObserver.observe(this.rootFontProbe.nativeElement);
    this.destroyRef.onDestroy(() => resizeObserver.disconnect());
  }
}
