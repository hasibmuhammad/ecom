import {Component, inject, OnInit} from '@angular/core';
import {FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

import {InputTextModule} from 'primeng/inputtext';
import {ButtonModule} from 'primeng/button';
import {InputNumber} from 'primeng/inputnumber';
import {Badge} from 'primeng/badge';
import {Divider} from 'primeng/divider';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    InputNumber,
    Badge,
    Divider,
  ],
  templateUrl: './order.component.html'
})
export class OrderComponent implements OnInit {
  orderForm!: FormGroup;

  private fb = inject(FormBuilder);

  ngOnInit() {
    this.initForm();
  }

  get orders(): FormArray {
    return this.orderForm.get('orders') as FormArray;
  }

  addOrder() {
    this.orders.push(
      this.fb.group({
        productName: ['', Validators.required],
        items: this.fb.array([
          this.fb.group({
            sku: ['', Validators.required],
            quantity: [1, [Validators.required, Validators.min(1)]]
          })
        ])
      })
    );
  }

  removeOrder(index: number) {
    if (this.orders.length > 1) {
      this.orders.removeAt(index);
    }
  }

  initForm() {
    this.orderForm = this.fb.group({
      name: ['', Validators.required],

      address: this.fb.group({
        street: ['', Validators.required],
        city: ['', Validators.required]
      }),

      orders: this.fb.array([
        this.fb.group({
          productName: ['', Validators.required],
          items: this.fb.array([
            this.fb.group({
              sku: ['', Validators.required],
              quantity: [1, Validators.required]
            })
          ])
        })
      ])
    });
  }

  onSubmit() {
    console.log('hello world', this.orderForm.getRawValue())
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }

    const orderInformation = this.orderForm.getRawValue();

    console.log(orderInformation);
  }
}
