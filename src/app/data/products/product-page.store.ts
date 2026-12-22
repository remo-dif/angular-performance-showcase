import { computed, DestroyRef, inject, Injectable, signal } from "@angular/core";
import { firstValueFrom, Subject, takeUntil } from "rxjs";
import { Product } from "../../domain/products/product.model";
import {
  type CatalogPreview,
  type ProductFilters,
  ProductApiService,
  PRODUCT_PAGE_SIZE,
} from "./product-api.service";

export function productFilterKey(filters: ProductFilters): string {
  return JSON.stringify([filters.query.trim().toLowerCase(), filters.category]);
}

interface PendingPage {
  stop: Subject<void>;
  promise: Promise<boolean>;
}

@Injectable()
export class ProductPageStore {
  private readonly api = inject(ProductApiService);
  private readonly cancelRequests = new Subject<void>();
  private readonly inFlight = new Map<number, PendingPage>();
  private readonly pinnedPages = new Set<number>();
  private generation = 0;
  private filters?: ProductFilters;

  private readonly activeKey = signal<string | undefined>(undefined);
  private readonly pages = signal(new Map<number, Product[]>());
  private readonly pending = signal(0);
  private readonly failedPages = signal(new Set<number>());
  readonly total = signal<number | undefined>(undefined);
  readonly loadedCount = computed(() => [...this.pages().values()].reduce((total, products) => total + products.length, 0));
  readonly loading = computed(() => this.pending() > 0);
  readonly error = computed(() => this.failedPages().size ? "Failed to load products" : null);
  readonly rows = computed(() => {
    const rows = new Array<Product | undefined>(this.total() ?? 0).fill(undefined);
    for (const [page, products] of this.pages()) {
      products.forEach((product, index) => {
        rows[(page - 1) * PRODUCT_PAGE_SIZE + index] = product;
      });
    }
    return rows;
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.generation++;
      this.cancelRequests.next();
      this.cancelRequests.complete();
    });
  }

  matches(filters: ProductFilters | undefined): boolean {
    return this.activeKey() === (filters ? productFilterKey(filters) : undefined);
  }

  configure(filters: ProductFilters | undefined, preview: CatalogPreview | undefined): void {
    if (!this.matches(filters)) {
      this.generation++;
      this.cancelRequests.next();
      this.inFlight.clear();
      this.pinnedPages.clear();
      this.filters = filters;
      this.activeKey.set(filters ? productFilterKey(filters) : undefined);
      this.pages.set(new Map());
      this.failedPages.set(new Set());
      this.pending.set(0);
      this.total.set(undefined);
      if (filters && (filters.query.trim() || filters.category !== "all")) void this.loadPage(1);
    }
    if (filters && !filters.query.trim() && filters.category === "all" && preview && this.total() === undefined) {
      this.total.set(preview.total);
      this.pages.set(new Map([[1, preview.products]]));
    }
  }

  loadRange(start: number, end: number): void {
    const total = this.total() ?? 0;
    if (end <= start || !total) return;
    const first = Math.floor(start / PRODUCT_PAGE_SIZE) + 1;
    const last = Math.ceil(Math.min(total, end + 5) / PRODUCT_PAGE_SIZE);
    for (const [page, request] of this.inFlight) {
      if ((page < first || page > last) && !this.pinnedPages.has(page)) {
        this.inFlight.delete(page);
        this.pending.update(count => count - 1);
        request.stop.next();
      }
    }
    for (let page = first; page <= last; page++) void this.loadPage(page);
  }

  async ensureIndex(index: number): Promise<Product | undefined> {
    if (index < 0 || index >= (this.total() ?? 0)) return undefined;
    const generation = this.generation;
    const page = Math.floor(index / PRODUCT_PAGE_SIZE) + 1;
    this.pinnedPages.add(page);
    try {
      const loaded = await this.loadPage(page);
      return loaded && generation === this.generation ? this.rows()[index] : undefined;
    } finally {
      if (generation === this.generation) this.pinnedPages.delete(page);
    }
  }

  retryFailed(): void {
    const pages = this.failedPages();
    this.failedPages.set(new Set());
    for (const page of pages) void this.loadPage(page);
  }

  private loadPage(page: number): Promise<boolean> {
    if (this.pages().has(page)) return Promise.resolve(true);
    const pending = this.inFlight.get(page);
    if (pending) return pending.promise;
    if (!this.filters || this.failedPages().has(page)) return Promise.resolve(false);

    const generation = this.generation;
    this.pending.update(count => count + 1);
    const stop = new Subject<void>();
    const request: PendingPage = {
      stop,
      promise: firstValueFrom(this.api.getPage(this.filters, page).pipe(takeUntil(this.cancelRequests), takeUntil(stop)))
      .then(result => {
        if (generation !== this.generation || this.inFlight.get(page) !== request) return false;
        const expectedLength = Math.max(0, Math.min(PRODUCT_PAGE_SIZE, result.total - (page - 1) * PRODUCT_PAGE_SIZE));
        if (result.page !== page || result.pageSize !== PRODUCT_PAGE_SIZE ||
            !Number.isSafeInteger(result.total) || result.total < 0 || result.products.length !== expectedLength ||
            (this.total() !== undefined && this.total() !== result.total)) {
          throw new Error("Invalid product page");
        }
        this.total.set(result.total);
        this.pages.update(pages => new Map(pages).set(page, result.products));
        return true;
      })
      .catch(() => {
        if (generation === this.generation && this.inFlight.get(page) === request) this.failedPages.update(pages => new Set(pages).add(page));
        return false;
      })
      .finally(() => {
        stop.complete();
        if (generation === this.generation && this.inFlight.get(page) === request) {
          this.inFlight.delete(page);
          this.pending.update(count => count - 1);
        }
      }),
    };
    this.inFlight.set(page, request);
    return request.promise;
  }
}
