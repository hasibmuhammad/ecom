import {Component, inject, OnInit} from '@angular/core';
import {OrderFormComponent} from "../order-form/order-form.component";
import {OrderInformation} from "../../../core/models/order-information.model";
import {OrderService} from "../../../core/services/order.service";
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-edit-order',
  imports: [
    OrderFormComponent
  ],
  templateUrl: './edit-order.component.html',
  styleUrl: './edit-order.component.css'
})
export class EditOrderComponent implements OnInit {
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
    console.log(orderInformation)
  }
}
