import { httpResource } from "@angular/common/http";
import { Injectable, signal } from "@angular/core";
import { Product } from "../../domain/products/product.model";

interface CatalogPreview {
  total: number;
  categories: string[];
  products: Product[];
}

@Injectable({
  providedIn: "root",
})
export class ProductApiService {
  private readonly apiUrl = "/fixtures/products.json";
  private readonly fullCatalogRequested = signal(false);

  readonly previewResource = httpResource<CatalogPreview>(() => "/fixtures/products-preview.json");
  readonly productsResource = httpResource<Product[]>(() => this.fullCatalogRequested() ? this.apiUrl : undefined, {
    debugName: "ProductApiService.products",
  });

  loadFullCatalog(): void {
    if (this.productsResource.error()) {
      this.productsResource.reload();
    } else {
      this.fullCatalogRequested.set(true);
    }
  }
}
