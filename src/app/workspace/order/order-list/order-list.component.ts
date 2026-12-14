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
import {ConfirmDialog} from "primeng/confirmdialog";
import {ConfirmationService, MessageService} from "primeng/api";
import {Dialog} from "primeng/dialog";
import {Badge} from "primeng/badge";
import {OrderSkeletonRowComponent} from "../order-skeleton-row/order-skeleton-row.component";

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
    ConfirmDialog,
    Dialog,
    Badge,
    OrderSkeletonRowComponent
  ],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.css'
})
export class OrderListComponent implements OnInit {
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService)
  private orderService = inject(OrderService)

  skeletonRows = Array.from({length: 10}, () => ({}));
  orders: OrderInformation[] = [];
  isLoading = false;
  previewVisible = false;
  selectedOrder: OrderInformation | null = null;

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.isLoading = true;
    this.orderService.getOrders().subscribe({
      next: (response) => {
        this.orders = response;
        this.isLoading = false;
      }
    });
  }

  deleteOrder(id: number | string) {
    return this.orderService.deleteOrder(id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Order deleted successfully',
        });
        this.loadOrders();
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Failed to delete the order',
        });
      }
    })
  }

  onDelete(id: number | string) {
    this.confirmationService.confirm({
      header: 'Delete order?',
      message: `Are you sure you want to delete the order? This can't be undone.`,
      icon: 'pi pi-trash text-red-400',
      rejectButtonProps: {label: 'Cancel', severity: 'secondary', outlined: true, size: 'small'},
      acceptButtonProps: {label: 'Delete', severity: 'danger', size: 'small'},
      accept: () => this.deleteOrder(id),
    });
  }

  preview(order: OrderInformation) {
    this.selectedOrder = order;
    this.previewVisible = true;
  }

  totalQty(order: OrderInformation): number {
    return order.orders.reduce(
      (sum, o) => sum + o.items.reduce((s, i) => s + i.qty, 0), 0
    );
  }
}
