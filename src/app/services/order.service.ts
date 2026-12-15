import {inject, Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {environment} from "../../environments/environment";
import {OrderInformation} from "../core/models/order-information.model";

@Injectable({providedIn: 'root'})
export class OrderService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/orders`;

  createOrder(payload: OrderInformation) {
    return this.http.post<OrderInformation>(this.url, payload);
  }

  getOrders() {
    return this.http.get<OrderInformation[]>(this.url);
  }

  getOrder(id: number | string) {
    return this.http.get<OrderInformation>(`${this.url}/${id}`);
  }

  updateOrder(id: number | string, payload: OrderInformation) {
    return this.http.patch(`${this.url}/${id}`, payload);
  }

  deleteOrder(id: number | string) {
    return this.http.delete<OrderInformation>(`${this.url}/${id}`);
  }

}