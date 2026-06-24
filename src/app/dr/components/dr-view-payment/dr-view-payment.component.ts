import { Component, OnInit } from '@angular/core';
import { PaymentService } from '../../accountant/services/payment.service';
import { ActivatedRoute } from '@angular/router';
import { DrPaymentViewModel } from '../../accountant/models/accountant-models';
import { AppService } from 'src/app/shared/services/app.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-dr-view-payment',
  templateUrl: './dr-view-payment.component.html',
  styleUrls: ['./dr-view-payment.component.scss']
})
export class DrViewPaymentComponent implements OnInit {

  payment: DrPaymentViewModel;

  constructor(
    private paymentService: PaymentService,
    private route: ActivatedRoute,
    private appResponse: AppService,
    public location: Location
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      if (p.has('paymentId')) {
        this.getPayment(p.get('paymentId'));
      }
    });
  }

  getPayment(id) {
    this.paymentService.drGetPayment(id).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.payment = res.result.payment;
    });
  }
}
