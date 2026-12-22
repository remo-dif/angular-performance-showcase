import { computed, DestroyRef, effect, inject, Injectable, signal, untracked } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { ProductService } from "../../core/services/product.service";
import { ProductPageStore } from "../../data/products/product-page.store";

@Injectable()
export class ProductsFacade {
  private readonly productService = inject(ProductService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly query = signal("");
  private readonly category = signal("all");
  readonly searchQuery = this.query.asReadonly();
  readonly selectedCategory = this.category.asReadonly();
  readonly isFiltering = computed(
    () =>
      Boolean(this.searchQuery().trim()) || this.selectedCategory() !== "all",
  );
  private readonly route = inject(ActivatedRoute);
  private readonly pageStore = inject(ProductPageStore);
  readonly searchMode =
    this.route.snapshot.queryParamMap.get("search-mode") === "client" ? "client" : "server";
  readonly catalogMode =
    this.searchMode === "client" || this.route.snapshot.queryParamMap.get("catalog-mode") === "full" ? "full" : "paged";
  readonly searchDebounceMs =
    this.searchMode === "server" && this.route.snapshot.queryParamMap.get("search-debounce") !== "0" ? 150 : 0;
  private readonly searchPending = signal(false);
  private searchTimer?: ReturnType<typeof setTimeout>;
  private readonly serverFiltering = computed(() => this.searchMode === "server" && this.isFiltering());
  private readonly pageCriteria = computed(() =>
    this.catalogMode === "paged" && !this.searchPending()
      ? { query: this.searchQuery(), category: this.selectedCategory() }
      : undefined,
  );
  private readonly pageActive = computed(() => {
    const criteria = this.pageCriteria();
    return !!criteria && this.pageStore.matches(criteria);
  });
  private readonly serverSearch = this.productService.createSearchResource(() =>
    this.catalogMode === "full" && this.serverFiltering() && !this.searchPending()
      ? { query: this.searchQuery(), category: this.selectedCategory() }
      : undefined,
  );
  readonly products = computed(() => {
    if (this.catalogMode === "paged") return this.pageActive() ? this.pageStore.rows() : [];
    if (this.serverFiltering()) {
      return !this.searchPending() && !this.serverSearch.isLoading() && this.serverSearch.hasValue()
        ? this.serverSearch.value()
        : [];
    }
    return this.productService.getFilteredProducts(this.searchQuery(), this.selectedCategory());
  });
  readonly resultCount = computed(() => {
    if (this.catalogMode === "paged") return this.pageActive() ? this.pageStore.total() ?? 0 : 0;
    return this.isFiltering() ? this.products().length : this.productService.total();
  });
  readonly loadedCount = computed(() =>
    this.catalogMode === "paged" ? this.pageActive() ? this.pageStore.loadedCount() : 0 : this.products().length,
  );

  readonly loading = computed(() => {
    if (this.catalogMode === "paged") {
      return !this.pageActive() || this.pageStore.loading() ||
        (!this.isFiltering() && this.productService.previewLoading());
    }
    return this.serverFiltering() ? this.searchPending() || this.serverSearch.isLoading() : this.productService.loading();
  });
  readonly error = computed(() => {
    if (this.catalogMode === "paged") {
      if (!this.pageActive()) return null;
      if (!this.isFiltering() && this.productService.previewError()) return "Failed to load products";
      return this.pageStore.error();
    }
    if (!this.serverFiltering()) return this.productService.error();
    return !this.searchPending() && this.serverSearch.error() ? "Failed to load products" : null;
  });

  retry(): void {
    if (this.catalogMode === "paged") {
      if (!this.isFiltering() && this.productService.previewError()) this.productService.retryPreview();
      else this.pageStore.retryFailed();
    } else if (this.serverFiltering()) this.serverSearch.reload();
    else this.productService.loadFullCatalog();
  }

  readonly categories = this.productService.categories;

  constructor() {
    this.destroyRef.onDestroy(() => clearTimeout(this.searchTimer));
    effect(() => {
      const criteria = this.pageCriteria();
      const preview = criteria && !criteria.query.trim() && criteria.category === "all" ? this.productService.preview() : undefined;
      untracked(() => this.pageStore.configure(criteria, preview));
    });
  }

  updateSearchQuery(query: string): void {
    const previousQuery = this.query().trim().toLowerCase();
    const normalizedQuery = query.trim().toLowerCase();
    this.query.set(query);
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
  }

  updateCategory(category: string): void {
    this.category.set(category);
    this.cancelSearchDelay();
    if (this.searchMode === "client" && this.isFiltering()) this.productService.loadFullCatalog();
  }

  clearFilters(): void {
    this.category.set("all");
    this.updateSearchQuery("");
  }

  loadRange(start: number, end: number): void {
    if (this.catalogMode === "paged" && this.pageActive()) this.pageStore.loadRange(start, end);
  }

  loadFullCatalog(): void {
    this.productService.loadFullCatalog();
  }

  loadMoreOnScroll(index: number, loadedCount: number): void {
    if (
      this.catalogMode === "full" &&
      !this.isFiltering() &&
      !this.productService.fullCatalogReady() &&
      !this.productService.error() &&
      index >= Math.max(1, loadedCount - 10)
    ) {
      this.loadFullCatalog();
    }
  }

  ensureIndex(index: number) {
    return this.catalogMode === "paged" ? this.pageStore.ensureIndex(index) : Promise.resolve(this.products()[index]);
  }

  private cancelSearchDelay(): void {
    clearTimeout(this.searchTimer);
    this.searchTimer = undefined;
    this.searchPending.set(false);
  }
}
