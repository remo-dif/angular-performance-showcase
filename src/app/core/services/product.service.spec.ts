import { provideHttpClient } from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { ApplicationRef, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { Product, ProductService } from "./product.service";

describe("ProductService", () => {
  const lamp: Product = {
    id: "lamp",
    name: "Desk lamp",
    category: "Home",
    description: "Adjustable",
    price: 20,
    stock: 3,
    image: {
      src: "fixtures/home-120.jpg",
      webpSrcset: "fixtures/home-120.webp 1x",
    },
  };
  const notebook: Product = {
    ...lamp,
    id: "notebook",
    name: "Notebook",
    category: "Books",
    description: "Desk stationery",
  };

  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ProductService);
    TestBed.tick();
  });

  afterEach(() => http.verify());

  function expectCatalogRequest() {
    http
      .expectOne({ method: "GET", url: "/api/v1/products/preview" })
      .flush({ total: 0, categories: [], products: [] });
    service.loadFullCatalog();
    TestBed.tick();
    return http.expectOne({ method: "GET", url: "/api/v1/products" });
  }

  it("loads the preview and leaves the full catalog unfetched until needed", async () => {
    http
      .expectOne({ method: "GET", url: "/api/v1/products/preview" })
      .flush({ total: 5000, categories: ["Books", "Home"], products: [lamp] });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(service.total()).toBe(5000);
    expect(service.categories()).toEqual(["Books", "Home"]);
    expect(service.getFilteredProducts("", "all")).toEqual([lamp]);
    expect(service.getFilteredProducts("Notebook", "all")).toEqual([]);
    http.expectNone("/api/v1/products");
  });

  it("exposes loading while the catalog request is pending", async () => {
    const request = expectCatalogRequest();
    expect(service.loading()).toBeTrue();
    expect(service.products()).toEqual([]);
    expect(service.error()).toBeNull();
    request.flush([]);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(service.loading()).toBeFalse();
  });

  it("exposes the loaded catalog, sorted categories and product lookup", async () => {
    expectCatalogRequest().flush([lamp, notebook]);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(service.products()).toEqual([lamp, notebook]);
    expect(service.categories()).toEqual(["Books", "Home"]);
    expect(service.getProductById("lamp")).toEqual(lamp);
    expect(service.getProductById("missing")).toBeUndefined();
    expect(service.loading()).toBeFalse();
    expect(service.error()).toBeNull();
  });

  it("intersects search matches with the selected category", async () => {
    expectCatalogRequest().flush([lamp, notebook]);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(service.getFilteredProducts(" DESK ", "all")).toEqual([
      lamp,
      notebook,
    ]);
    expect(service.getFilteredProducts(" DESK ", "Books")).toEqual([notebook]);
    expect(service.getFilteredProducts("lamp", "Books")).toEqual([]);
  });

  it("cancels obsolete SQL searches and requests only the active filter", async () => {
    http.expectOne("/api/v1/products/preview").flush({ total: 5000, categories: ["Books", "Home"], products: [lamp] });
    const query = signal("");
    const search = TestBed.runInInjectionContext(() =>
      service.createSearchResource(() => query() ? { query: query(), category: "Books" } : undefined),
    );
    query.set("Desk");
    TestBed.tick();
    const obsolete = http.expectOne("/api/v1/products?q=desk&category=Books");
    expect(search.isLoading()).toBeTrue();
    query.set(" Notebook ");
    TestBed.tick();
    expect(obsolete.cancelled).toBeTrue();
    http.expectOne("/api/v1/products?q=notebook&category=Books").flush([notebook]);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(search.value()).toEqual([notebook]);
    http.expectNone("/api/v1/products");
    query.set("");
    TestBed.tick();
    expect(search.hasValue()).toBeFalse();
    search.destroy();
  });

  it("distinguishes an empty response from a failed request", async () => {
    expectCatalogRequest().flush([]);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(service.products()).toEqual([]);
    expect(service.categories()).toEqual([]);
    expect(service.loading()).toBeFalse();
    expect(service.error()).toBeNull();
  });

  it("exposes the failure and keeps catalog queries safe after an HTTP error", async () => {
    expectCatalogRequest().flush(null, {
      status: 503,
      statusText: "Service Unavailable",
    });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(service.error()).toBe("Failed to load products");
    expect(service.loading()).toBeFalse();
    expect(service.getFilteredProducts("Desk", "Home")).toEqual([]);
    expect(service.getProductById("lamp")).toBeUndefined();
  });
});
