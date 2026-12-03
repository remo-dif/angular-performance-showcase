import { DOCUMENT, NgOptimizedImage } from "@angular/common";
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { CdkVirtualScrollViewport, ScrollingModule } from "@angular/cdk/scrolling";
import { FormsModule } from "@angular/forms";
import { animationFrameScheduler, filter, observeOn, Subscription, take } from "rxjs";
import { Product, ProductService } from "../../core/services/product.service";

@Component({
  selector: "app-products",
  imports: [FormsModule, NgOptimizedImage, ScrollingModule],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: "./products.component.html",
  styleUrl: "./products.component.scss",
})
export class ProductsComponent {
  readonly productService = inject(ProductService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  // State management with signals
  readonly searchQuery = signal("");
  readonly selectedCategory = signal("all");

  readonly categories = this.productService.categories;
  readonly productItemSize = signal(this.getProductItemSize());

  @ViewChild(CdkVirtualScrollViewport)
  private viewport?: CdkVirtualScrollViewport;

  @ViewChild("rootFontProbe", { static: true })
  private rootFontProbe!: ElementRef<HTMLElement>;

  private pendingFocus?: Subscription;

  constructor() {
    afterNextRender(() => this.observeRootFontSize());
  }

  filteredProducts(): Product[] {
    return this.productService.getFilteredProducts(this.searchQuery(), this.selectedCategory());
  }

  updateSearchQuery(query: string): void {
    this.pendingFocus?.unsubscribe();
    this.searchQuery.set(query);
    this.viewport?.scrollToIndex(0);
  }

  updateCategory(category: string): void {
    this.pendingFocus?.unsubscribe();
    this.selectedCategory.set(category);
    this.viewport?.scrollToIndex(0);
  }

  onProductKeydown(event: KeyboardEvent, index: number): void {
    if (event.key !== "Tab" || !this.viewport) return;

    const range = this.viewport.getRenderedRange();
    const direction = event.shiftKey ? -1 : 1;
    const products = this.filteredProducts();
    let nextIndex = index + direction;
    while (nextIndex >= 0 && nextIndex < products.length && products[nextIndex].stock === 0) {
      nextIndex += direction;
    }
    const nextIndexOutsideRenderedRange = nextIndex < range.start || nextIndex >= range.end;

    if (!nextIndexOutsideRenderedRange || nextIndex < 0 || nextIndex >= products.length) return;

    event.preventDefault();
    const viewport = this.viewport;
    const source = this.document.activeElement;
    this.pendingFocus?.unsubscribe();
    this.pendingFocus = viewport.renderedRangeStream.pipe(
      filter(nextRange => nextIndex >= nextRange.start && nextIndex < nextRange.end),
      take(1),
      observeOn(animationFrameScheduler),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(() => {
      const active = this.document.activeElement;
      if (active !== source && active !== this.document.body) return;
      viewport.elementRef.nativeElement
        .querySelector<HTMLButtonElement>(`[data-product-index="${nextIndex}"] button:not(:disabled)`)
        ?.focus();
    });
    viewport.scrollToIndex(nextIndex);
  }

  private getProductItemSize(): number {
    const rootFontSize = Number.parseFloat(
      this.document.defaultView?.getComputedStyle(this.document.documentElement).fontSize ?? "16px",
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
