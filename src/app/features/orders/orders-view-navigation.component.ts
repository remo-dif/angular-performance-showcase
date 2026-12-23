import { Component } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: "app-orders-view-navigation",
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav aria-label="Orders view">
      @for (view of views; track view.path) {
        <a [routerLink]="view.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">{{ view.label }}</a>
      }
    </nav>
  `,
  styles: `
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-xs) var(--space-sm);
      margin-block: 0 var(--space-sm);
    }

    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding-inline: var(--space-xs);
      border-bottom: 2px solid transparent;
    }

    a.active {
      color: var(--color-text-primary);
      border-color: var(--color-accent-cyan);
      font-weight: 600;
    }

    a:focus-visible {
      outline: 2px solid var(--color-accent-cyan);
      outline-offset: 2px;
    }
  `,
})
export class OrdersViewNavigationComponent {
  protected readonly views = [
    { path: "/orders", label: "Table view" },
    { path: "/orders/virtual", label: "CDK virtual view" },
    { path: "/orders/grid", label: "AG Grid view" },
  ];
}
