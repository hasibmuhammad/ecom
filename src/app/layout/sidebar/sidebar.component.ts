import {Component, HostListener} from '@angular/core';
import {RouterModule} from '@angular/router';
import {MenuItem} from 'primeng/api';
import {MenuModule} from 'primeng/menu';
import {DrawerModule} from 'primeng/drawer';
import {ButtonModule} from 'primeng/button';
import {Avatar} from "primeng/avatar";

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterModule,
    MenuModule,
    DrawerModule,
    ButtonModule,
    Avatar
  ],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
  sidebarVisible = false;

  items: MenuItem[] = [
    {
      label: 'WORKSPACE',
      items: [
        {
          label: 'Orders',
          icon: 'pi pi-shopping-cart',
          routerLink: '/orders'
        },
      ]
    }
  ];

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth >= 768) {
      this.sidebarVisible = false;
    }
  }
}