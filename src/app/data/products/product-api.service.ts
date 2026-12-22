import { HttpClient, httpResource } from "@angular/common/http";
import { inject, Service, signal } from "@angular/core";
import { Product } from "../../domain/products/product.model";

export interface CatalogPreview {
  total: number;
  categories: string[];
  products: Product[];
}

export interface ProductFilters {
  query: string;
  category: string;
}

export interface ProductPage {
  total: number;
  page: number;
  pageSize: number;
  products: Product[];
}

export const PRODUCT_PAGE_SIZE = 50;

function filterParams(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams();
  const query = filters.query.trim().toLowerCase();
  if (query) params.set("q", query);
  if (filters.category !== "all") params.set("category", filters.category);
  return params;
}

@Service()
export class ProductApiService {
  private readonly http = inject(HttpClient);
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

  createSearchResource(criteria: () => ProductFilters | undefined) {
    return httpResource<Product[]>(() => {
      const filters = criteria();
      if (!filters) return undefined;
      const params = filterParams(filters);
      return `${this.apiUrl}?${params}`;
    });
  }

  getPage(filters: ProductFilters, page: number) {
    const params = filterParams(filters);
    params.set("page", String(page));
    return this.http.get<ProductPage>(`${this.apiUrl}/pages?${params}`);
  }

  loadFullCatalog(): void {
    if (this.productsResource.error()) {
      this.productsResource.reload();
    } else {
      this.fullCatalogRequested.set(true);
    }
  }
}
