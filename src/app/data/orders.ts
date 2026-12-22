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

export function loadOrderPage(page: () => number) {
  return httpResource<OrderPage>(() => `/api/v1/orders?page=${page()}`);
}

export function loadAnalyticsOrderTotals() {
  return httpResource<number[]>(() => "/api/v1/analytics/order-totals", {
    defaultValue: [],
  });
}
