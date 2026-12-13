import {Component} from '@angular/core';
import {OrderFormComponent} from "../order-form/order-form.component";
import {OrderInformation} from "../../../core/models/order-information.model";

@Component({
  selector: 'app-edit-order',
  imports: [
    OrderFormComponent
  ],
  templateUrl: './edit-order.component.html',
  styleUrl: './edit-order.component.css'
})
export class EditOrderComponent {
  onSubmit(orderInformation: OrderInformation) {
    console.log(orderInformation)
  }
}
