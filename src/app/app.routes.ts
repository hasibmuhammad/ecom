import {Routes} from '@angular/router';
import {MainComponent} from "./layout/main/main.component";

export const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      {
        path: 'orders',
        loadComponent: () => import('./workspace/order/order-list/order-list.component').then(m => m.OrderListComponent)
      },
      {
        path: 'orders/create',
        loadComponent: () => import('./workspace/order/create-order/create-order.component').then(m => m.CreateOrderComponent)
      },
      {
        path: 'orders/edit/:id',
        loadComponent: () => import('./workspace/order/edit-order/edit-order.component').then(m => m.EditOrderComponent)
      },
      {path: '**', redirectTo: 'orders'},
    ]
  }
];