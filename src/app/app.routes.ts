import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full",
  },
  {
    path: "dashboard",
    loadComponent: () =>
      import("./features/dashboard/dashboard.component").then(
        (module) => module.DashboardComponent,
      ),
    title: "Dashboard | Performance Showcase",
  },
  {
    path: "products",
    loadComponent: () =>
      import("./features/products/products.component").then(
        (module) => module.ProductsComponent,
      ),
    title: "Products | Performance Showcase",
  },
  {
    path: "analytics",
    loadComponent: () =>
      import("./features/analytics/analytics.component").then(
        (module) => module.AnalyticsComponent,
      ),
    title: "Analytics | Performance Showcase",
  },
  {
    path: "orders/virtual",
    loadComponent: () =>
      import("./features/orders/orders-virtual.component").then(
        module => module.OrdersVirtualComponent,
      ),
    title: "Orders | Performance Showcase",
  },
  {
    path: "orders/grid",
    loadComponent: () =>
      import("./features/orders/orders-grid.component").then(
        module => module.OrdersGridComponent,
      ),
    title: "Orders | Performance Showcase",
  },
  {
    path: "orders",
    loadComponent: () =>
      import("./features/orders/orders.component").then(
        (module) => module.OrdersComponent,
      ),
    title: "Orders | Performance Showcase",
  },
  {
    path: "settings",
    loadComponent: () =>
      import("./features/settings/settings.component").then(
        (module) => module.SettingsComponent,
      ),
    title: "Settings | Performance Showcase",
  },
  {
    path: "**",
    loadComponent: () =>
      import("./features/not-found/not-found.component").then(
        (module) => module.NotFoundComponent,
      ),
    title: "404 | Performance Showcase",
  },
];
