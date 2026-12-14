import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {Badge} from "primeng/badge";
import {Button} from "primeng/button";
import {Divider} from "primeng/divider";
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from "@angular/forms";
import {InputNumber} from "primeng/inputnumber";
import {InputText} from "primeng/inputtext";
import {OrderInformation} from "../../../core/models/order-information.model";
import {Select} from "primeng/select";

@Component({
  selector: 'app-order-form',
  imports: [
    Badge,
    Button,
    Divider,
    FormsModule,
    InputNumber,
    InputText,
    ReactiveFormsModule,
    Select
  ],
  templateUrl: './order-form.component.html',
  styleUrl: './order-form.component.css'
})
export class OrderFormComponent {
  private fb = inject(FormBuilder);

  orderForm!: FormGroup;

  @Input() title = '';
  @Input() subtitle = '';
  @Input() submitButtonLabel = '';
  @Input() saving = false;
  @Output() submitted = new EventEmitter<OrderInformation>();
  @Input() initialValue: OrderInformation | null = null;

  defaultCities = [
    'Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal',
    'Rangpur', 'Mymensingh', 'Cumilla', 'Bogura', 'Gazipur', 'Narayanganj'
  ];

  ngOnInit() {
    this.initForm();
    if (this.initialValue) this.patchForm(this.initialValue);
  }

  initForm() {
    const PHONE_PATTERN = /^(?:\+?88)?01[3-9]\d{8}$/;
    this.orderForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(PHONE_PATTERN)]],
      address: this.fb.group({
        street: ['', Validators.required],
        city: ['', Validators.required]
      }),
      orders: this.fb.array([
        this.createOrder()
      ])
    });
  }

  patchForm(order: OrderInformation) {
    this.orders.clear();
    order.orders.forEach((o) => {
      const group = this.createOrder();
      const items = group.get('items') as FormArray;

      items.clear();
      o.items.forEach(() => items.push(this.createItem()));
      this.orders.push(group);
    });

    this.orderForm.patchValue(order);
  }

  resetForm() {
    this.initForm();
    if (this.initialValue) this.patchForm(this.initialValue);
  }

  get orders(): FormArray {
    return this.orderForm.get('orders') as FormArray;
  }

  getItems(orderIndex: number): FormArray {
    return this.orders.at(orderIndex).get('items') as FormArray;
  }

  createItem() {
    return this.fb.group({
      sku: ['', Validators.required],
      qty: [1, [Validators.required, Validators.min(1)]]
    })
  }

  createOrder() {
    return this.fb.group({
      productName: ['', Validators.required],
      items: this.fb.array([this.createItem()])
    })
  }

  addOrder() {
    this.orders.push(this.createOrder());
  }

  removeOrder(index: number) {
    if (this.orders.length > 1) {
      this.orders.removeAt(index);
    }
  }

  addItemToOrder(orderIndex: number) {
    this.getItems(orderIndex).push(this.createItem())
  }

  removeItemFromOrder(orderIndex: number, itemIndex: number) {
    const items = this.getItems(orderIndex);

    if (items.length > 1) {
      items.removeAt(itemIndex);
    }
  }

  isInvalid(control: AbstractControl | null): boolean {
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  onSubmit() {
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }

    const orderInformation = this.orderForm.getRawValue() as OrderInformation;

    this.submitted.emit(orderInformation)
  }
}
