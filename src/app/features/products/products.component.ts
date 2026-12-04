import { DOCUMENT, NgOptimizedImage } from "@angular/common";
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { CdkVirtualScrollViewport, ScrollingModule } from "@angular/cdk/scrolling";
import { FormsModule } from "@angular/forms";
import { animationFrameScheduler, debounceTime, filter, observeOn, Subject, Subscription, take } from "rxjs";
import { type Product, ProductService } from "../../core/services/product.service";

@Component({
  selector: "app-products",
  imports: [FormsModule, NgOptimizedImage, ScrollingModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./products.component.html",
  styleUrl: "./products.component.scss",
})
export class ProductsComponent {
  readonly productService = inject(ProductService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly searchChanges = new Subject<string>();

  // State management with signals
  protected readonly searchInput = signal("");
  readonly searchQuery = signal("");
  readonly selectedCategory = signal("all");
  protected readonly isFiltering = computed(() => Boolean(this.searchQuery().trim()) ||
    this.selectedCategory() !== "all");
  protected readonly filteredProducts = computed(() =>
    this.productService.getFilteredProducts(this.searchQuery(), this.selectedCategory()),
  );

  readonly categories = this.productService.categories;
  readonly productItemSize = signal(this.getProductItemSize());

  @ViewChild(CdkVirtualScrollViewport)
  private viewport?: CdkVirtualScrollViewport;

  @ViewChild("rootFontProbe", { static: true })
  private rootFontProbe!: ElementRef<HTMLElement>;

  private pendingFocus?: Subscription;

  constructor() {
    this.searchChanges.pipe(
      debounceTime(150),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(query => this.applySearchQuery(query));
    afterNextRender(() => this.observeRootFontSize());
  }

  protected trackProductById(_index: number, product: Product): string {
    return product.id;
  }

  updateSearchQuery(query: string): void {
    this.searchInput.set(query);
    this.searchChanges.next(query);
  }

  updateCategory(category: string): void {
    this.pendingFocus?.unsubscribe();
    this.selectedCategory.set(category);
    if (this.isFiltering()) this.productService.loadFullCatalog();
    this.viewport?.scrollToIndex(0);
  }

  protected loadMoreOnScroll(index: number, loadedCount: number): void {
    if (!this.isFiltering() && !this.productService.fullCatalogReady() &&
        !this.productService.error() && index >= Math.max(1, loadedCount - 10)) {
      this.productService.loadFullCatalog();
    }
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

  private applySearchQuery(query: string): void {
    this.pendingFocus?.unsubscribe();
    this.searchQuery.set(query);
    if (this.isFiltering()) this.productService.loadFullCatalog();
    this.viewport?.scrollToIndex(0);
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
