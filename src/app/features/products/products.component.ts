import { DOCUMENT, NgOptimizedImage } from "@angular/common";
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import {
  CdkVirtualScrollViewport,
  ScrollingModule,
} from "@angular/cdk/scrolling";
import {
  animationFrameScheduler,
  filter,
  observeOn,
  Subscription,
  take,
} from "rxjs";
import {
  type Product,
  ProductService,
} from "../../core/services/product.service";

@Component({
  selector: "app-products",
  imports: [NgOptimizedImage, ScrollingModule],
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
  protected readonly isFiltering = computed(
    () =>
      Boolean(this.searchQuery().trim()) || this.selectedCategory() !== "all",
  );
  private readonly route = inject(ActivatedRoute);
  protected readonly searchMode =
    this.route.snapshot.queryParamMap.get("search-mode") === "client" ? "client" : "server";
  protected readonly searchDebounceMs =
    this.searchMode === "server" && this.route.snapshot.queryParamMap.get("search-debounce") !== "0" ? 150 : 0;
  private readonly searchPending = signal(false);
  private searchTimer?: ReturnType<typeof setTimeout>;
  private readonly serverFiltering = computed(() => this.searchMode === "server" && this.isFiltering());
  private readonly serverSearch = this.productService.createSearchResource(() =>
    this.serverFiltering() && !this.searchPending()
      ? { query: this.searchQuery(), category: this.selectedCategory() }
      : undefined,
  );
  protected readonly filteredProducts = computed(() => {
    if (this.serverFiltering()) {
      return !this.searchPending() && !this.serverSearch.isLoading() && this.serverSearch.hasValue()
        ? this.serverSearch.value()
        : [];
    }
    return this.productService.getFilteredProducts(this.searchQuery(), this.selectedCategory());
  });
  protected readonly loading = computed(() =>
    this.serverFiltering() ? this.searchPending() || this.serverSearch.isLoading() : this.productService.loading(),
  );
  protected readonly error = computed(() =>
    this.serverFiltering()
      ? !this.searchPending() && this.serverSearch.error() ? "Failed to load products" : null
      : this.productService.error(),
  );

  protected retry(): void {
    if (this.serverFiltering()) this.serverSearch.reload();
    else this.productService.loadFullCatalog();
  }

  readonly categories = this.productService.categories;
  readonly productItemSize = signal(this.getProductItemSize());

  @ViewChild(CdkVirtualScrollViewport)
  private viewport?: CdkVirtualScrollViewport;

  @ViewChild("rootFontProbe", { static: true })
  private rootFontProbe!: ElementRef<HTMLElement>;

  private pendingFocus?: Subscription;

  constructor() {
    afterNextRender(() => this.observeRootFontSize());
    this.destroyRef.onDestroy(() => clearTimeout(this.searchTimer));
  }

  protected trackProductById(_index: number, product: Product): string {
    return product.id;
  }

  updateSearchQuery(query: string): void {
    this.pendingFocus?.unsubscribe();
    const previousQuery = this.searchQuery().trim().toLowerCase();
    const normalizedQuery = query.trim().toLowerCase();
    this.searchQuery.set(query);
    if (this.searchDebounceMs && previousQuery !== normalizedQuery) {
      this.cancelSearchDelay();
      if (normalizedQuery) {
        this.searchPending.set(true);
        this.searchTimer = setTimeout(() => {
          this.searchTimer = undefined;
          this.searchPending.set(false);
        }, this.searchDebounceMs);
      }
    }
    if (this.searchMode === "client" && this.isFiltering()) this.productService.loadFullCatalog();
    this.viewport?.scrollToIndex(0);
  }

  updateCategory(category: string): void {
    this.pendingFocus?.unsubscribe();
    this.selectedCategory.set(category);
    this.cancelSearchDelay();
    if (this.searchMode === "client" && this.isFiltering()) this.productService.loadFullCatalog();
    this.viewport?.scrollToIndex(0);
  }

  private cancelSearchDelay(): void {
    clearTimeout(this.searchTimer);
    this.searchTimer = undefined;
    this.searchPending.set(false);
  }

  protected clearFilters(): void {
    this.selectedCategory.set("all");
    this.updateSearchQuery("");
  }

  protected loadMoreOnScroll(index: number, loadedCount: number): void {
    if (
      !this.isFiltering() &&
      !this.productService.fullCatalogReady() &&
      !this.productService.error() &&
      index >= Math.max(1, loadedCount - 10)
    ) {
      this.productService.loadFullCatalog();
    }
  }

  onProductKeydown(event: KeyboardEvent, index: number): void {
    if (event.key !== "Tab" || !this.viewport) return;

    const range = this.viewport.getRenderedRange();
    const direction = event.shiftKey ? -1 : 1;
    const products = this.filteredProducts();
    let nextIndex = index + direction;
    while (
      nextIndex >= 0 &&
      nextIndex < products.length &&
      products[nextIndex].stock === 0
    ) {
      nextIndex += direction;
    }
    const nextIndexOutsideRenderedRange =
      nextIndex < range.start || nextIndex >= range.end;

    if (
      !nextIndexOutsideRenderedRange ||
      nextIndex < 0 ||
      nextIndex >= products.length
    )
      return;

    event.preventDefault();
    const viewport = this.viewport;
    const source = this.document.activeElement;
    this.pendingFocus?.unsubscribe();
    this.pendingFocus = viewport.renderedRangeStream
      .pipe(
        filter(
          (nextRange) =>
            nextIndex >= nextRange.start && nextIndex < nextRange.end,
        ),
        take(1),
        observeOn(animationFrameScheduler),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        const active = this.document.activeElement;
        if (active !== source && active !== this.document.body) return;
        viewport.elementRef.nativeElement
          .querySelector<HTMLButtonElement>(
            `[data-product-index="${nextIndex}"] button:not(:disabled)`,
          )
          ?.focus();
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
