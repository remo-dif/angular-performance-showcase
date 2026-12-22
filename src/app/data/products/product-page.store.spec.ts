import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { Product } from "../../domain/products/product.model";
import { ProductPageStore } from "./product-page.store";

describe("ProductPageStore", () => {
  const product = (index: number): Product => ({
    id: `prod-${index}`, name: `Product ${index}`, category: "Books",
    price: 10, stock: 1, image: { src: "fixtures/books-120.jpg", webpSrcset: "fixtures/books-120.webp 1x" },
    description: `Catalog item ${index}`,
  });
  const page = (number: number, total = 5000) => ({
    total, page: number, pageSize: 50,
    products: Array.from({ length: Math.min(50, total - (number - 1) * 50) }, (_, index) =>
      product((number - 1) * 50 + index + 1)),
  });
  let store: ProductPageStore;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), ProductPageStore],
    });
    store = TestBed.inject(ProductPageStore);
    http = TestBed.inject(HttpTestingController);
    TestBed.tick();
    http.expectOne("/api/v1/products/preview").flush({ total: 5000, categories: ["Books"], products: page(1).products });
    store.configure({ query: "", category: "all" }, { total: 5000, categories: ["Books"], products: page(1).products });
  });
  afterEach(() => http.verify());

  it("keeps the logical list length and deduplicates requests while canceling an abandoned range", async () => {
    expect(store.rows().length).toBe(5000);
    expect(store.loadedCount()).toBe(50);
    store.loadRange(105, 110);
    store.loadRange(106, 112);
    const abandoned = http.expectOne("/api/v1/products/pages?page=3");
    store.loadRange(3070, 3075);
    expect(abandoned.cancelled).toBeTrue();
    const requested = http.expectOne("/api/v1/products/pages?page=62");
    const ensured = store.ensureIndex(3070);
    requested.flush(page(62));
    expect((await ensured)?.id).toBe("prod-3071");
    expect(store.loadedCount()).toBe(100);
    expect(store.rows()[100]).toBeUndefined();
    expect(store.error()).toBeNull();
    store.loadRange(3070, 3075);
    http.expectNone("/api/v1/products/pages?page=62");
  });

  it("cancels the previous filtered request and retries a failed current page", async () => {
    store.configure({ query: "1", category: "all" }, undefined);
    const obsolete = http.expectOne("/api/v1/products/pages?q=1&page=1");
    store.configure({ query: "", category: "Books" }, undefined);
    expect(obsolete.cancelled).toBeTrue();
    http.expectOne("/api/v1/products/pages?category=Books&page=1")
      .flush(null, { status: 503, statusText: "Unavailable" });
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(store.error()).toBe("Failed to load products");
    store.retryFailed();
    const retry = http.expectOne("/api/v1/products/pages?category=Books&page=1");
    retry.flush(page(1, 1000));
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(store.total()).toBe(1000);
    expect(store.loadedCount()).toBe(50);
    expect(store.error()).toBeNull();
  });
});
