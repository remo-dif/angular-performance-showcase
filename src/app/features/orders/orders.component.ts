import { Component, inject } from "@angular/core";
import { OrdersViewNavigationComponent } from "./orders-view-navigation.component";
import { OrdersFacade } from "./orders.facade";

@Component({
  selector: "app-orders",
  imports: [OrdersViewNavigationComponent],
  providers: [OrdersFacade],
  templateUrl: "./orders.component.html",
  styleUrl: "./orders.component.scss",
})
export class OrdersComponent {
  protected readonly facade = inject(OrdersFacade);
}
