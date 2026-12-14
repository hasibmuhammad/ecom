import {Component, inject} from '@angular/core';
import {OrderFormComponent} from "../order-form/order-form.component";
import {OrderInformation} from "../../../core/models/order-information.model";
import {OrderService} from "../../../core/services/order.service";
import {MessageService} from "primeng/api";
import {Router} from "@angular/router";

@Component({
  selector: 'app-create-order',
  imports: [
    OrderFormComponent
  ],
  templateUrl: './create-order.component.html',
  styleUrl: './create-order.component.css'
})
export class CreateOrderComponent {
  private router = inject(Router);
  private orderService = inject(OrderService);
  private messageService = inject(MessageService);

  isSaving = false;

  onSubmit(orderInformation: OrderInformation) {
    this.isSaving = true;
    this.orderService.createOrder(orderInformation).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Order created successfully',
        });
        this.router.navigate(['/orders']);
        this.isSaving = false;
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Failed to create order',
        });
        this.isSaving = false;
      }
    })
  }
}
