import {inject, Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../environments/environment";
import {OrderInformation} from "../models/order-information.model";

@Injectable({providedIn: 'root'})
export class OrderService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/orders`;

  getAll() {
    return this.http.get<OrderInformation[]>(this.url)
  }

  createOrder(payload: OrderInformation) {
    return this.http.post<OrderInformation>(this.url, payload);
  }
}