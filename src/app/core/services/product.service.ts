import { computed, inject, Service } from "@angular/core";
import { ProductApiService } from "../../data/products/product-api.service";
import { Product } from "../../domain/products/product.model";
import { ProductCatalogService } from "./product-catalog.service";

export type { Product } from "../../domain/products/product.model";

@Service()
export class ProductService {
  private readonly productApi = inject(ProductApiService);
  private readonly catalog = inject(ProductCatalogService);

  private readonly productsResource = this.productApi.productsResource;
  private readonly previewResource = this.productApi.previewResource;
  readonly preview = computed(() => this.previewResource.hasValue() ? this.previewResource.value() : undefined);
  readonly previewLoading = this.previewResource.isLoading;
  readonly previewError = this.previewResource.error;
  retryPreview(): void {
    this.previewResource.reload();
  }
  readonly fullCatalogReady = computed(() => this.productsResource.hasValue());

  readonly products = computed(() => {
    if (this.productsResource.hasValue()) {
      return this.productsResource.value();
    }

    return this.previewResource.hasValue()
      ? this.previewResource.value().products
      : [];
  });

  readonly total = computed(() =>
    !this.fullCatalogReady() && this.previewResource.hasValue()
      ? this.previewResource.value().total
      : this.products().length,
  );

  readonly loading = computed(
    () => this.previewResource.isLoading() || this.productsResource.isLoading(),
  );

  readonly error = computed(() => {
    if (this.fullCatalogReady()) return null;
    return this.previewResource.error() || this.productsResource.error()
      ? "Failed to load products"
      : null;
  });

  readonly categories = computed(() =>
    !this.fullCatalogReady() && this.previewResource.hasValue()
      ? this.previewResource.value().categories
      : this.catalog.getCategories(this.products()),
  );

  createSearchResource(criteria: () => { query: string; category: string } | undefined) {
    return this.productApi.createSearchResource(criteria);
  }

  loadFullCatalog(): void {
    this.productApi.loadFullCatalog();
  }

  getFilteredProducts(
    searchQuery: string,
    selectedCategory: string,
  ): Product[] {
    if (!searchQuery.trim() && selectedCategory === "all")
      return this.products();
    if (!this.fullCatalogReady()) return [];
    const categoryProducts = this.catalog.filterByCategory(
      this.products(),
      selectedCategory,
    );

    return this.catalog.searchProducts(categoryProducts, searchQuery);
  }

  getProductById(id: string): Product | undefined {
    return this.catalog.getProductById(this.products(), id);
  }
}
