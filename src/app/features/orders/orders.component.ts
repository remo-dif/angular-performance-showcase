import { ChangeDetectionStrategy, Component, linkedSignal, signal } from "@angular/core";
import { loadOrderPage } from "../../data/orders";

@Component({
  selector: "app-orders",
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./orders.component.html",
  styleUrl: "./orders.component.scss",
})
export class OrdersComponent {
  protected readonly page = signal(1);
  protected readonly orderPage = loadOrderPage(this.page);
  protected readonly pageCount = linkedSignal({
    source: () => this.orderPage.hasValue() ? this.orderPage.value().pageCount : undefined,
    computation: (count, previous): number => count ?? previous?.value ?? 1,
  });

  protected changePage(offset: number): void {
    const target = this.page() + offset;
    if (!this.orderPage.isLoading() && target >= 1 && target <= this.pageCount()) {
      this.page.set(target);
    }
  }
}
