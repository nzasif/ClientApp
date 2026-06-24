import { Injectable } from '@angular/core';
import { ServerApiService } from '../../../shared/services/server/server-api.service';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { Observable, Subject } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { PaymentViewModel, UpdateAccountantModel } from '../models/accountant-models';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})

export class PaymentService {

  private paymentStore: NgForage;

  constructor(
    private api: ServerApiService,
    private ngf: NgForage
  ) {
    this.paymentStore = ngf.clone({storeName: NgForageStores.paymentStore});
  }

  updateAccountantSubject = new Subject<UpdateAccountantModel>();

  getAllPayments(d, m, y, drPracTimeName: string, isFromServer = false): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      const route = `${apiRoutes.ViewAllPaymentsRoute}?d=${d}&m=${m}&y=${y}&drPracTimeName=${drPracTimeName}`;
      this.api.doGet(route, true).subscribe(res => {
        if (res.result !== null) {
          const ps = res.result.payments as PaymentViewModel[];

          ps.forEach(p => {
            this.paymentStore.setItem(p.paymentId, p).then(pp => {
              console.log('saved payment');
            });
          });
        }
        sub.next(res);
        sub.complete();
      });
    });
  }

  getPayment(paymentId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {

      this.paymentStore.getItem<PaymentViewModel>(paymentId).then(payment => {

        if (payment !== null) {
          sub.next({status: '200', error: null, result: {payment}});
          sub.complete();
          return;
        }

        const route = `${apiRoutes.GetPaymentRoute}?paymentId=${paymentId}`;

        this.api.doGet(route, true).subscribe(res => {
          if (res.result !== null) {
            const p = res.result.payment as PaymentViewModel;

            this.paymentStore.setItem(p.paymentId, p).then(pp => {
              console.log('saved payment');
            });
          }
          sub.next(res);
          sub.complete();
        });
      });
    });
  }

  togglePaid(paymentId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      const route = `${apiRoutes.ToggleConfirmPaymentRoute}?paymentId=${paymentId}`;

      this.api.doGet(route, true).subscribe(res => {
        if (res.error === null) {
          this.paymentStore.getItem<PaymentViewModel>(paymentId).then(payment => {
            if (payment !== null) {
              payment.paid = !payment.paid;

              this.paymentStore.setItem(payment.paymentId, payment).then(pp => {
                console.log('saved payment with paid = ' + payment.paid);
              });
              return;
            }
          });
        } // if end
        sub.next(res);
        sub.complete();
      });
    });
  }

  // used by dr
  drGetPayment(paymentId: string): Observable<IServerResponse> {
    const route = `${apiRoutes.GetPaymentRoute}?paymentId=${paymentId}`;
    return this.api.doGet(route, true);
  }

  // called from signalr
  updateAccountantStaff(model: UpdateAccountantModel) {
    if (model.isRemoved) {
      this.removePayment(model.paymentId).then(() => {
        this.updateAccountantSubject.next(model);
      });
      return;
    }

    this.getPaymentFromServer(model.paymentId).subscribe(res => {
      this.updateAccountantSubject.next(model);
    });
  }

  private getPaymentFromServer(paymentId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      const route = `${apiRoutes.GetPaymentRoute}?paymentId=${paymentId}`;
      this.api.doGet(route, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }
        const p = res.result.payment as PaymentViewModel;

        this.paymentStore.setItem(p.paymentId, p).then(pp => {
          console.log('saved payment');
          sub.next(res);
          sub.complete();
        });
      });
    });
  }

  private removePayment(reportId: string) {
    return this.paymentStore.removeItem(reportId);
  }
}
