import {Component, inject, OnInit} from '@angular/core';
import {Button} from "primeng/button";
import {RouterLink} from "@angular/router";
import {TableModule} from "primeng/table";
import {OrderInformation} from "../../../core/models/order-information.model";
import {IconField} from "primeng/iconfield";
import {InputIcon} from "primeng/inputicon";
import {InputText} from "primeng/inputtext";
import {Tag} from "primeng/tag";
import {Avatar} from "primeng/avatar";
import {Tooltip} from "primeng/tooltip";
import {OrderService} from "../../../core/services/order.service";
import {Skeleton} from "primeng/skeleton";

@Component({
  selector: 'app-order-list',
  imports: [
    Button,
    RouterLink,
    TableModule,
    IconField,
    InputIcon,
    InputText,
    Tag,
    Avatar,
    Tooltip,
    Skeleton
  ],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.css'
})
export class OrderListComponent implements OnInit {
  private orderService = inject(OrderService)
  orders: OrderInformation[] = [];

  isLoading = false;
  skeletonRows = Array.from({length: 10}, () => ({}));

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.isLoading = true;
    this.orderService.getAll().subscribe({
      next: (response) => {
        this.orders = response;
        this.isLoading = false;
      }
    });
  }

  totalQty(order: OrderInformation): number {
    return order.orders.reduce(
      (sum, o) => sum + o.items.reduce((s, i) => s + i.qty, 0), 0
    );
  }
}
