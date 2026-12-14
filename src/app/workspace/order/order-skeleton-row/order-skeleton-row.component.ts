import {Component} from '@angular/core';
import {Skeleton} from "primeng/skeleton";

@Component({
  selector: 'tr[app-order-skeleton-row]',
  imports: [
    Skeleton
  ],
  templateUrl: './order-skeleton-row.component.html',
  styleUrl: './order-skeleton-row.component.css'
})
export class OrderSkeletonRowComponent {

}
