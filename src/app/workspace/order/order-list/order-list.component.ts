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
import {ProgressBar} from "primeng/progressbar";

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
    ProgressBar
  ],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.css'
})
export class OrderListComponent implements OnInit {
  private orderService = inject(OrderService)
  orders: OrderInformation[] = [];

  isLoading = false;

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
}
