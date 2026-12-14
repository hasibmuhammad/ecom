import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderSkeletonRowComponent } from './order-skeleton-row.component';

describe('OrderSkeletonRowComponent', () => {
  let component: OrderSkeletonRowComponent;
  let fixture: ComponentFixture<OrderSkeletonRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderSkeletonRowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderSkeletonRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
