import { CurrencyPipe, DecimalPipe } from "@angular/common";
import { httpResource } from "@angular/common/http";
import { Component } from "@angular/core";

interface CountByName {
  name: string;
  count: number;
}

interface DashboardSummary {
  productCount: number;
  orderCount: number;
  totalOrderValue: number;
  averageOrderValue: number;
  topCategories: CountByName[];
}

@Component({
  selector: "app-dashboard",
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: "./dashboard.component.html",
  styleUrl: "./dashboard.component.scss",
})
export class DashboardComponent {
  protected readonly summary = httpResource<DashboardSummary>(
    () => "/fixtures/dashboard-summary.json",
  );
}
