import { HttpClient } from "@angular/common/http";
import { computed, DestroyRef, inject, Injectable, signal } from "@angular/core";
import type { IDatasource, IGetRowsParams } from "ag-grid-community";
import { finalize, Subscription } from "rxjs";
import { ORDER_PAGE_SIZE, type OrderPage, orderPageUrl } from "../../data/orders";

@Injectable()
export class OrdersGridFacade {
  private readonly http = inject(HttpClient);
  private readonly requests = new Subscription();
  private readonly pending = signal(0);
  private readonly orderCount = signal<number | undefined>(undefined);
  private readonly failed = signal(false);

  readonly total = this.orderCount.asReadonly();
  readonly loading = computed(() => this.pending() > 0);
  readonly error = this.failed.asReadonly();
  readonly pageCount = computed(() => Math.ceil((this.total() ?? 0) / ORDER_PAGE_SIZE));

  readonly datasource: IDatasource = {
    getRows: params => this.loadBlock(params),
    destroy: () => this.requests.unsubscribe(),
  };

  constructor() {
    inject(DestroyRef).onDestroy(() => this.requests.unsubscribe());
  }

  clearError(): void {
    this.failed.set(false);
  }

  private loadBlock(params: IGetRowsParams): void {
    if (this.requests.closed) return;
    if (params.startRow % ORDER_PAGE_SIZE !== 0 ||
        params.endRow - params.startRow !== ORDER_PAGE_SIZE) {
      this.failed.set(true);
      params.failCallback();
      return;
    }

    const page = params.startRow / ORDER_PAGE_SIZE + 1;
    this.pending.update(count => count + 1);
    const request = this.http.get<OrderPage>(orderPageUrl(page)).pipe(
      finalize(() => this.pending.update(count => count - 1)),
    ).subscribe({
      next: result => {
        this.orderCount.set(result.total);
        params.successCallback(result.orders, result.total);
      },
      error: () => {
        this.failed.set(true);
        params.failCallback();
      },
    });
    this.requests.add(request);
  }
}
