import { HttpClient } from "@angular/common/http";
import { DestroyRef, inject, Injectable, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { type OrderPage, orderPageUrl } from "../../data/orders";

const MAX_CACHED_PAGES = 3;

@Injectable()
export class OrdersFacade {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cache = new Map<number, OrderPage>();
  private readonly currentPage = signal(1);
  private readonly currentData = signal<OrderPage | undefined>(undefined);
  private readonly count = signal(1);
  private readonly pending = signal(false);
  private readonly failed = signal(false);

  readonly page = this.currentPage.asReadonly();
  readonly data = this.currentData.asReadonly();
  readonly pageCount = this.count.asReadonly();
  readonly loading = this.pending.asReadonly();
  readonly error = this.failed.asReadonly();

  constructor() {
    this.loadPage(1);
  }

  changePage(offset: number): void {
    const target = this.page() + offset;
    if (this.loading() || target < 1 || target > this.pageCount() || target === this.page()) return;
    this.loadPage(target);
  }

  retry(): void {
    if (this.error() && !this.loading()) this.loadPage(this.page());
  }

  private loadPage(page: number): void {
    this.currentPage.set(page);
    this.failed.set(false);
    const cached = this.cache.get(page);
    if (cached) {
      this.remember(page, cached);
      this.show(cached);
      return;
    }

    this.currentData.set(undefined);
    this.pending.set(true);
    this.http.get<OrderPage>(orderPageUrl(page)).pipe(
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      next: data => {
        this.remember(page, data);
        this.show(data);
        this.pending.set(false);
      },
      error: () => {
        this.failed.set(true);
        this.pending.set(false);
      },
    });
  }

  private show(data: OrderPage): void {
    this.currentData.set(data);
    this.count.set(data.pageCount);
  }

  private remember(page: number, data: OrderPage): void {
    // Map insertion order tracks recency, including successful cache hits.
    this.cache.delete(page);
    this.cache.set(page, data);
    if (this.cache.size > MAX_CACHED_PAGES) {
      this.cache.delete(this.cache.keys().next().value!);
    }
  }
}
