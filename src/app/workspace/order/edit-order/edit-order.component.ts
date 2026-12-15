import {Component, inject, OnInit} from '@angular/core';
import {OrderFormComponent} from "../order-form/order-form.component";
import {OrderInformation} from "../../../core/models/order-information.model";
import {ActivatedRoute} from "@angular/router";
import {OrderFacade} from "../../../facades/order.facade";
import {AsyncPipe} from "@angular/common";

@Component({
  selector: 'app-edit-order',
  imports: [
    OrderFormComponent,
    AsyncPipe
  ],
  templateUrl: './edit-order.component.html',
  styleUrl: './edit-order.component.css'
})
export class EditOrderComponent implements OnInit {
  private orderFacade = inject(OrderFacade);
  private route = inject(ActivatedRoute);

  state$ = this.orderFacade.state$;

  getId() {
    return this.route.snapshot.paramMap.get("id") ?? null;
  }

  ngOnInit() {
    const id = this.getId();
    if (!id) return;

    this.orderFacade.getOrder(id);
  }

  onSubmit(orderInformation: OrderInformation) {
    const id = this.getId();
    if (!id) return;

    this.orderFacade.updateOrder(id, orderInformation)
  }
}
