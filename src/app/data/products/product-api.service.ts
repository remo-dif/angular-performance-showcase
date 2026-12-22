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

  loadFullCatalog(): void {
    if (this.productsResource.error()) {
      this.productsResource.reload();
    } else {
      this.fullCatalogRequested.set(true);
    }
  }
}
