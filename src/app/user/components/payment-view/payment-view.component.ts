import { Component, OnInit } from '@angular/core';
import { PatVisitsService } from '../../services/pat-visits.service';
import { ActivatedRoute } from '@angular/router';
import { PatPaymentViewModel } from '../../models/pat-report-models';

@Component({
  selector: 'app-payment-view',
  templateUrl: './payment-view.component.html',
  styleUrls: ['./payment-view.component.scss']
})
export class PaymentViewComponent implements OnInit {

  payment: PatPaymentViewModel;

  constructor(
    private visits: PatVisitsService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      if (p.has('paymentId')) {
        this.getPayment(p.get('paymentId'));
      }
    });
  }

  getPayment(id) {
    this.visits.viewPayment(id).subscribe(res => {
      if (res.error !== null) {
        return;
      }

      this.payment = res.result.payment;
    });
  }
}
