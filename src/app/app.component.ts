import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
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
  protected readonly navigation = inject(Router).currentNavigation;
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
}
