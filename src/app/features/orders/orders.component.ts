import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { OrdersFacade } from "./orders.facade";

@Component({
  selector: "app-orders",
  imports: [RouterLink],
  providers: [OrdersFacade],
  templateUrl: "./orders.component.html",
  styleUrl: "./orders.component.scss",
})
export class OrdersComponent {
  protected readonly facade = inject(OrdersFacade);
}
