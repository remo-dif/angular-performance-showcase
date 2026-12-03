import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component } from '@angular/core';

interface CountByName {
  name: string;
  count: number;
}

interface DashboardSummary {
  productCount: number;
  orderCount: number;
  deliveredRevenue: number;
  topCategories: CountByName[];
  orderStatuses: CountByName[];
}

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe, DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  protected readonly summary = httpResource<DashboardSummary>(() => '/fixtures/dashboard-summary.json');
}
