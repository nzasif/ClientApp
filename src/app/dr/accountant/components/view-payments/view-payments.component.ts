import { Component, OnInit } from '@angular/core';
import { PaymentService } from '../../services/payment.service';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { PaymentViewModel } from '../../models/accountant-models';
import { DrPracTimeViewModel } from 'src/app/dr/all-staff/models/dr-prac-time-models';
import { DrPracTimeService } from 'src/app/dr/all-staff/services/dr-prac-time.service';
import { ConfirmPaymentComponent } from '../confirm-payment/confirm-payment.component';
import { MatDialog } from '@angular/material/dialog';
import { PaymentSignalRService } from '../../services/payment-signal-r.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-view-payments',
  templateUrl: './view-payments.component.html',
  styleUrls: ['./view-payments.component.scss']
})
export class ViewPaymentsComponent implements OnInit {

  inProcess = false;

  payments: PaymentViewModel[] = [];
  paymentsCopy: PaymentViewModel[] = [];

  drAllPracTimes: DrPracTimeViewModel[] = [];
  // for searching
  date: Date = null;
  drPracTimeName: string = null;

  msg: string;

  constructor(
    private paymentService: PaymentService,
    private paymentSignalr: PaymentSignalRService,
    private drPracTimeService: DrPracTimeService,
    private dateTime: DateTimeService,
    private dialog: MatDialog,
    public appResponse: AppService,
  ) {
    drPracTimeService.getDrPracTimes().subscribe(res => {
      if (res.error !== null) {
        appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      this.drAllPracTimes = res.result.drPracTimes;
    });

    paymentSignalr.connectToHub();
  }

  ngOnInit(): void {
    this.paymentService.updateAccountantSubject.subscribe(res => {
      if (res.isRemoved) {
        this.paymentsCopy = this.paymentsCopy.filter(p => p.paymentId !== res.paymentId);
        this.payments = this.paymentsCopy;
        return;
      }

      this.getPayment(res.paymentId);
    });

    this.date = new Date(sessionStorage.getItem('paymentDate'));
    this.drPracTimeName = sessionStorage.getItem('paymentTime');

    this.getAllPayments();
  }

  getAllPayments() {
    if (this.date === null || this.drPracTimeName === null) {
      return;
    }

    this.inProcess = true;

    sessionStorage.setItem('paymentDate', this.date.toDateString());
    sessionStorage.setItem('paymentTime', this.drPracTimeName);

    const d = this.date.getDate();
    const m = this.date.getMonth() + 1;
    const y = this.date.getFullYear();

    this.paymentService.getAllPayments(
      d, m, y, this.drPracTimeName
    ).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      const ps = res.result.payments as PaymentViewModel[];
      this.paymentsCopy = ps.reverse();
      this.payments = this.paymentsCopy;
    });
  }

  toggleConfirmPayment(id) {
    this.inProcess = true;
    this.paymentService.togglePaid(id).subscribe(res => {
      this.inProcess = false;
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.paymentsCopy.forEach(p => {
        if (p.paymentId === id) {
          p.paid = !p.paid;
          return;
        }
      });

      this.payments = this.paymentsCopy;
    });
  }

  // filteration
  filterPayments(v: string) {
    if (!(this.paymentsCopy.length > 0)) {
      return;
    }

    if (v === null) {
      this.payments = this.paymentsCopy;
      return;
    }

    this.payments = this.paymentsCopy.filter(p =>
      p.patName.toLowerCase().includes(v.toLowerCase()));
  }

  private getPayment(paymentId: string) {
    this.inProcess = true;
    this.paymentService.getPayment(paymentId).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      const ps = res.result.payment as PaymentViewModel;

      // first filter to avoid duplicate entries
      this.paymentsCopy = this.paymentsCopy.filter(p => p.paymentId !== paymentId);

      this.paymentsCopy.unshift(ps);

      this.payments = this.paymentsCopy;
    });
  }
}
