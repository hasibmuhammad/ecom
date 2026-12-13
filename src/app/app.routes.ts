import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'orders/create',
    loadComponent: () => import('./workspace/order/create-order/create-order.component').then(m => m.CreateOrderComponent)
  },
  {
    path: 'orders/edit/:id',
    loadComponent: () => import('./workspace/order/edit-order/edit-order.component').then(m => m.EditOrderComponent)
  },
  {
    path: 'orders',
    loadComponent: () => import('./workspace/order/order-list/order-list.component').then(m => m.OrderListComponent)
  },

  // always redirect to order/create route
  {path: '**', redirectTo: 'orders/create'},
];