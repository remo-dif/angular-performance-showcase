import { Component, inject, signal } from "@angular/core";
import { OrdersViewNavigationComponent } from "./orders-view-navigation.component";
import { AgGridAngular } from "ag-grid-angular";
import {
  type ColDef,
  type GridApi,
  type GridReadyEvent,
  type PaginationChangedEvent,
  InfiniteRowModelModule,
  PaginationModule,
  RenderApiModule,
  colorSchemeDark,
  themeQuartz,
} from "ag-grid-community";
import { type Order, ORDER_PAGE_SIZE } from "../../data/orders";
import { OrdersGridFacade } from "./orders-grid.facade";

@Component({
  selector: "app-orders-grid",
  imports: [AgGridAngular, OrdersViewNavigationComponent],
  providers: [OrdersGridFacade],
  templateUrl: "./orders-grid.component.html",
  styleUrl: "./orders-grid.component.scss",
})
export class OrdersGridComponent {
  protected readonly facade = inject(OrdersGridFacade);
  private api?: GridApi<Order>;
  protected readonly page = signal(1);
  protected readonly pageSize = ORDER_PAGE_SIZE;
  protected readonly modules = [InfiniteRowModelModule, PaginationModule, RenderApiModule];
  protected readonly theme = themeQuartz.withPart(colorSchemeDark).withParams({
    backgroundColor: "var(--color-bg-card)",
    foregroundColor: "var(--color-text-primary)",
    accentColor: "var(--color-accent-cyan)",
    fontFamily: "var(--font-body)",
  });

  protected readonly columns: ColDef<Order>[] = [
    { field: "id", headerName: "Order", minWidth: 105, flex: 1 },
    { field: "product", headerName: "Product", minWidth: 155, flex: 2 },
    { field: "quantity", headerName: "Quantity", minWidth: 110, flex: 1 },
    { field: "total", headerName: "Total (USD)", minWidth: 125, flex: 1 },
  ];
  protected readonly defaultColumn: ColDef<Order> = {
    sortable: false, filter: false, resizable: false, suppressMovable: true,
  };
  protected readonly getRowId = ({ data }: { data: Order }) => String(data.id);

  protected onGridReady(event: GridReadyEvent<Order>): void {
    this.api = event.api;
    event.api.setGridAriaProperty("label", "Orders");
  }

  protected onPaginationChanged(event: PaginationChangedEvent<Order>): void {
    this.page.set(event.api.paginationGetCurrentPage() + 1);
  }

  protected changePage(offset: number): void {
    const target = this.page() + offset;
    if (!this.api || this.facade.loading() || this.facade.error() ||
        target < 1 || target > this.facade.pageCount()) return;
    this.api.paginationGoToPage(target - 1);
  }

  protected retry(): void {
    this.facade.clearError();
    this.api?.purgeInfiniteCache();
  }
}
