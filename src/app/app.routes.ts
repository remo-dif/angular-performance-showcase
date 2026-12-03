import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ProductsComponent } from './features/products/products.component';
import { AnalyticsComponent } from './features/analytics/analytics.component';
import { OrdersComponent } from './features/orders/orders.component';
import { SettingsComponent } from './features/settings/settings.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    title: 'Dashboard | Performance Showcase'
  },
  {
    path: 'products',
    component: ProductsComponent,
    title: 'Products | Performance Showcase'
  },
  {
    path: 'analytics',
    component: AnalyticsComponent,
    title: 'Analytics | Performance Showcase'
  },
  {
    path: 'orders',
    component: OrdersComponent,
    title: 'Orders | Performance Showcase'
  },
  {
    path: 'settings',
    component: SettingsComponent,
    title: 'Settings | Performance Showcase'
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: '404 | Performance Showcase'
  }
];
