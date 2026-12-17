import {inject, Injectable} from "@angular/core";
import {OrderInformation} from "../core/models/order-information.model";
import {OrderService} from "../services/order.service";
import {MessageService} from "primeng/api";
import {Router} from "@angular/router";
import {BehaviorSubject, combineLatest, finalize, tap} from "rxjs";

@Injectable({providedIn: "root"})

export class OrderFacade {
  private orderService = inject(OrderService);
  private messageService = inject(MessageService);
  private router = inject(Router);

  private ordersSubject = new BehaviorSubject<OrderInformation[]>([]);
  private orderSubject = new BehaviorSubject<OrderInformation | null>(null);
  private savingSubject = new BehaviorSubject<boolean>(false);
  private loadingSubject = new BehaviorSubject<boolean>(false);

  orders$ = this.ordersSubject.asObservable();
  order$ = this.orderSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();
  saving$ = this.savingSubject.asObservable();

  state$ = combineLatest({
    orders: this.orders$,
    order: this.order$,
    loading: this.loading$,
    saving: this.saving$
  });

  getOrders() {
    this.loadingSubject.next(true);

    this.orderService.getOrders().pipe(
      finalize(() => {
        this.loadingSubject.next(false)
      })
    ).subscribe({
      next: (orders) => {
        this.ordersSubject.next(orders)
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load orders'
        });
      }
    })
  }

  getOrder(id: number | string) {
    this.orderSubject.next(null);
    this.loadingSubject.next(true);

    this.orderService.getOrder(id).pipe(
      finalize(() => {
        this.loadingSubject.next(false);
      })
    ).subscribe({
      next: response => {
        this.orderSubject.next(response);
      },
      error: (error) => {
        console.error("Error loading order", error);
      }
    });
  }

  createOrder(payload: OrderInformation) {
    this.savingSubject.next(true);
    this.orderService.createOrder(payload).pipe(
      finalize(() => {
        this.savingSubject.next(false);
      })
    ).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Order created successfully',
        });
        this.router.navigate(['/orders']);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Failed to create order',
        });
      }
    })
  }

  updateOrder(id: number | string, payload: OrderInformation) {
    this.savingSubject.next(true);

    this.orderService.updateOrder(id, payload).pipe(
      finalize(() => {
        this.savingSubject.next(false);
      })
    ).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: "Order updated successfully"
        });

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

  deleteOrder(id: number | string) {
    this.orderService.deleteOrder(id).pipe(
      tap(() => {
        const currentOrders = this.ordersSubject.value;
        this.ordersSubject.next(currentOrders.filter(order => order.id !== id));
      })
    ).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Order deleted successfully',
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Failed to delete the order',
        });
      }
    })
  }
}