import { Component, computed } from "@angular/core";
import { loadAnalyticsOrderTotals } from "../../data/orders";

@Component({
  selector: "app-analytics",
  imports: [],
  templateUrl: "./analytics.component.html",
  styleUrl: "./analytics.component.scss",
})
export class AnalyticsComponent {
  readonly orderTotals = loadAnalyticsOrderTotals();

  readonly chartPoints = computed(() => {
    const totals = this.orderTotals.value();
    const max = Math.max(1, ...totals);
    return totals
      .map(
        (total, index) =>
          `${((index * 1000) / totals.length).toFixed(2)},${(240 - (total * 230) / max).toFixed(2)}`,
      )
      .join(" ");
  });
}
