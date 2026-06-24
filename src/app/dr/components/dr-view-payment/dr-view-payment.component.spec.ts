import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrViewPaymentComponent } from './dr-view-payment.component';

describe('DrViewPaymentComponent', () => {
  let component: DrViewPaymentComponent;
  let fixture: ComponentFixture<DrViewPaymentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrViewPaymentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrViewPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
