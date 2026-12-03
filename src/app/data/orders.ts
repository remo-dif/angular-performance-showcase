import { httpResource } from '@angular/common/http';

export interface Order {
  id: number;
  product: string;
  quantity: number;
  total: number;
}

export function loadOrders() {
  return httpResource<Order[]>(() => '/fixtures/orders.json', { defaultValue: [] });
}
