import { ChangeDetectionStrategy, Component } from '@angular/core';
import { loadOrders } from '../../data/orders';

@Component({
  selector: 'app-analytics',
  imports: [],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss',
})
export class AnalyticsComponent {
  readonly orders = loadOrders();

  chartPoints(): string {
    const orders = this.orders.value().slice(0, 10000);
    const max = Math.max(1, ...orders.map(order => order.total));
    return orders.map((order, index) =>
      `${(index * 1000 / orders.length).toFixed(2)},${(240 - order.total * 230 / max).toFixed(2)}`
    ).join(' ');
  }
}
