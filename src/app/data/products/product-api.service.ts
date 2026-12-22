import { httpResource } from "@angular/common/http";
import { Service, signal } from "@angular/core";
import { Product } from "../../domain/products/product.model";

interface CatalogPreview {
  total: number;
  categories: string[];
  products: Product[];
}

@Service()
export class ProductApiService {
  private readonly apiUrl = "/api/v1/products";
  private readonly fullCatalogRequested = signal(false);

  readonly previewResource = httpResource<CatalogPreview>(
    () => "/api/v1/products/preview",
  );
  readonly productsResource = httpResource<Product[]>(
    () => (this.fullCatalogRequested() ? this.apiUrl : undefined),
    {
      debugName: "ProductApiService.products",
    },
  );

  createSearchResource(criteria: () => { query: string; category: string } | undefined) {
    return httpResource<Product[]>(() => {
      const filters = criteria();
      if (!filters) return undefined;
      const params = new URLSearchParams();
      const query = filters.query.trim().toLowerCase();
      if (query) params.set("q", query);
      if (filters.category !== "all") params.set("category", filters.category);
      return `${this.apiUrl}?${params}`;
    });
  }

  loadFullCatalog(): void {
    if (this.productsResource.error()) {
      this.productsResource.reload();
    } else {
      this.fullCatalogRequested.set(true);
    }
  }
}
