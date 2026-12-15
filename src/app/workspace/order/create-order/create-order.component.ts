import {Component, inject} from '@angular/core';
import {OrderFormComponent} from "../order-form/order-form.component";
import {OrderInformation} from "../../../core/models/order-information.model";
import {OrderFacade} from "../../../facades/order.facade";
import {AsyncPipe} from "@angular/common";

@Component({
  selector: 'app-create-order',
  imports: [
    OrderFormComponent,
    AsyncPipe
  ],
  templateUrl: './create-order.component.html',
  styleUrl: './create-order.component.css'
})
export class CreateOrderComponent {
  private orderFacade = inject(OrderFacade)

  state$ = this.orderFacade.state$;
  
  onSubmit(orderInformation: OrderInformation) {
    this.orderFacade.createOrder(orderInformation);
  }
}
