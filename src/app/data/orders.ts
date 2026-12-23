import { httpResource } from "@angular/common/http";

export interface Order {
  id: number;
  product: string;
  quantity: number;
  total: number;
}

export interface OrderPage {
  total: number;
  pageCount: number;
  orders: Order[];
}

export const ORDER_PAGE_SIZE = 50;

export function orderPageUrl(page: number): string {
  return `/api/v1/orders?page=${page}`;
}

export function loadOrderPage(page: () => number) {
  return httpResource<OrderPage>(() => orderPageUrl(page()));
}

export function loadAnalyticsOrderTotals() {
  return httpResource<number[]>(() => "/api/v1/analytics/order-totals", {
    defaultValue: [],
  });
}
