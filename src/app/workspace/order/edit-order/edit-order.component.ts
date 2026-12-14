import {Component, inject, OnInit} from '@angular/core';
import {OrderFormComponent} from "../order-form/order-form.component";
import {OrderInformation} from "../../../core/models/order-information.model";
import {OrderService} from "../../../core/services/order.service";
import {ActivatedRoute, Router} from "@angular/router";
import {MessageService} from "primeng/api";

@Component({
  selector: 'app-edit-order',
  imports: [
    OrderFormComponent
  ],
  templateUrl: './edit-order.component.html',
  styleUrl: './edit-order.component.css'
})
export class EditOrderComponent implements OnInit {
  private router = inject(Router);
  private messageService = inject(MessageService);
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);

  order: OrderInformation | null = null;
  isSaving = false;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id");

    if (!id) return;

    this.orderService.getOrder(id).subscribe({
      next: response => {
        this.order = response;
      }
    });
  }

  onSubmit(orderInformation: OrderInformation) {
    const id = this.route.snapshot.paramMap.get("id");

    if (!id) return;

    this.isSaving = true;
    this.orderService.updateOrder(id, orderInformation).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: "Order updated successfully"
        });
        this.isSaving = false;

        this.router.navigate(['/orders']);
      },
      error: () => {
        this.messageService.add({
          severity: "error",
          summary: "Failed to update order"
        })
      }
    })
  }
}
