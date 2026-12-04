import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from "@angular/core";
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: "app-root",
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush, // Performance optimization
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly routeContent = viewChild.required<ElementRef<HTMLElement>>("routeContent");
  protected readonly navigation = this.router.currentNavigation;
  readonly sidebarCollapsed = signal(false);

  readonly navItems: readonly NavItem[] = [
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/products", label: "Products", icon: "📦" },
    { path: "/analytics", label: "Analytics", icon: "📈" },
    { path: "/orders", label: "Orders", icon: "🛒" },
  ];

  toggleSidebar(): void {
    this.sidebarCollapsed.update((collapsed) => !collapsed);
  }

  protected focusRouteHeading(): void {
    if (!this.router.lastSuccessfulNavigation() || this.navigation()?.trigger !== "imperative") return;

    afterNextRender(() => {
      const heading = this.routeContent().nativeElement.querySelector("h1");
      if (!heading) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }, { injector: this.injector });
  }
}
