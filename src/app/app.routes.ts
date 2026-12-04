import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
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
    loadComponent: () => import('./features/products/products.component').then(module => module.ProductsComponent),
    title: 'Products | Performance Showcase'
  },
  {
    path: 'analytics',
    loadComponent: () => import('./features/analytics/analytics.component').then(module => module.AnalyticsComponent),
    title: 'Analytics | Performance Showcase'
  },
  {
    path: 'orders',
    loadComponent: () => import('./features/orders/orders.component').then(module => module.OrdersComponent),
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
