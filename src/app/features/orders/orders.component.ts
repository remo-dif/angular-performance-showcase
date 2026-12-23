import { CdkVirtualScrollViewport, ScrollingModule } from "@angular/cdk/scrolling";
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from "@angular/core";
import { RouterLink } from "@angular/router";
import type { Order } from "../../data/orders";
import { OrdersFacade } from "./orders.facade";

@Component({
  selector: "app-orders",
  imports: [RouterLink, ScrollingModule],
  providers: [OrdersFacade],
  templateUrl: "./orders.component.html",
  styleUrl: "./orders.component.scss",
})
export class OrdersComponent {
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
