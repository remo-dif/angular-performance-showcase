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
  return httpResource<OrderPage>(() => `/fixtures/orders-pages/${page()}.json`);
}

export function loadAnalyticsOrderTotals() {
  return httpResource<number[]>(() => "/fixtures/analytics-order-totals.json", {
    defaultValue: [],
  });
}
