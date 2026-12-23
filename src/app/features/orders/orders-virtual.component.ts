import { CdkVirtualScrollViewport, ScrollingModule } from "@angular/cdk/scrolling";
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from "@angular/core";
import { OrdersViewNavigationComponent } from "./orders-view-navigation.component";
import type { Order } from "../../data/orders";
import { OrdersFacade } from "./orders.facade";

@Component({
  selector: "app-orders-virtual",
  imports: [OrdersViewNavigationComponent, ScrollingModule],
  providers: [OrdersFacade],
  templateUrl: "./orders-virtual.component.html",
  styleUrl: "./orders-virtual.component.scss",
})
export class OrdersVirtualComponent {
  protected readonly facade = inject(OrdersFacade);
  protected readonly rowSize = signal(52);
  private readonly viewport = viewChild(CdkVirtualScrollViewport);
  private readonly rowSizeProbe = viewChild.required<ElementRef<HTMLElement>>("rowSizeProbe");
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const probe = this.rowSizeProbe().nativeElement;
      const updateSize = () => this.rowSize.set(probe.getBoundingClientRect().height);
      updateSize();
      const observer = new ResizeObserver(updateSize);
      observer.observe(probe);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected trackOrderById(_index: number, order: Order): number {
    return order.id;
  }

  protected changePage(offset: number): void {
    const previous = this.facade.page();
    this.facade.changePage(offset);
    if (this.facade.page() !== previous) this.viewport()?.scrollToIndex(0);
  }
}
