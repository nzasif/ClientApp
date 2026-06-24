import { Injectable } from '@angular/core';
import { NgForage } from 'ngforage';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { Observable, Subject } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { ReferredXrayViewModel, XraySubmitModel, UpdateXrayStaffModel } from '../models/xray-staff-models';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { tap } from 'rxjs/operators';
import { DateTimeService } from 'src/app/shared/services/date-time.service';

@Injectable({
  providedIn: 'root'
})
export class XrayStaffService {

  private referredXrayStore: NgForage;

  constructor(
    private ngf: NgForage,
    private api: ServerApiService,
    private dateTime: DateTimeService,
  ) {
    this.referredXrayStore = ngf.clone({storeName: NgForageStores.referredXrayStore});
  }

  xrayStaffUpdateSubject = new Subject<UpdateXrayStaffModel>();

  getTodayReferredXrays(d, m, y, drPracTimeName: string): Observable<IServerResponse> {
    const route = `${apiRoutes.GetReferredXraysRoute}?d=${d}&m=${m}&y=${y}&drPracTimeName=${drPracTimeName}`;
    return this.api.doGet(route, true).
    pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        // save locally
        const xrays = res.result.patXrays as ReferredXrayViewModel[];
        xrays.forEach(x => {
          this.referredXrayStore.setItem<ReferredXrayViewModel>(x.xrayId, x).then(xx => {
            console.log('xray added with id: ' + xx.xrayId);
          });
        }); // foreach ends
      })
    ); // api ends
  }

  // getTodayReferredXraysFromLocalStorage() {
  //   const xrays: ReferredXrayViewModel[] = [];
  //   return this.referredXrayStore.iterate<ReferredXrayViewModel, void>((x, k, i) => {
  //     if (x !== undefined) {
  //       xrays.push(x);
  //     }
  //   }).then(() => {
  //     return xrays;
  //   });
  // }

  getReferredXray(xrayId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {

      this.referredXrayStore.getItem<ReferredXrayViewModel>(xrayId).then(patXray => {
        if (patXray !== null) {
          sub.next({status: '200', error: null, result: {patXray}});
          sub.complete();
          return;
        }

        return this.api.doGet(apiRoutes.GetReferredXrayRoute + '?xrayId=' + xrayId, true).subscribe(res => {
          if (res.error === null) {
            const xray = res.result.patXray as ReferredXrayViewModel;

            this.referredXrayStore.setItem<ReferredXrayViewModel>(xray.xrayId, xray).then(xx => {
              console.log('xray added with id: ' + xx.xrayId);
              sub.next(res);
              sub.complete();
            });
          }
        });
      });
    });
  }

  submitXrayResult(model: XraySubmitModel): Observable<IServerResponse> {
    const formData = new FormData();
    formData.append('xrayId', model.xrayId);
    formData.append('patReportId', model.patReportId);
    formData.append('attachmentFile', model.attachmentFile);
    formData.append('xrayFee', model.xrayFee.toString());
    formData.append('xrayResult', model.xrayResult);

    return new Observable<IServerResponse>(sub => {
      this.api.doPost(apiRoutes.SubmitXrayResultRoute, formData, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        // save submittedTest view
        // prepare it
        // bring its referView
        this.getReferredXray(model.xrayId).subscribe(res2 => {
          if (res2.error === null) {
            const x = res2.result.patXray as ReferredXrayViewModel;

            x.attachmentUri = res.result.attachmentUri;
            x.xraySubmitDateTime = res.result.submitDate;
            x.xrayFee = model.xrayFee;
            x.xrayResult = model.xrayResult;

            this.referredXrayStore.setItem(x.xrayId, x).then(xx => {
              console.log('Referred xray updated with id: ' + xx.xrayId);
            });
          }
        });

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new observle ends
  }

  // called from xraySiganlr
  updateXrayStaff(model: UpdateXrayStaffModel) {
    if (model.isRemoved) {
      this.removeXray(model.xrayId).then(() => {
        this.xrayStaffUpdateSubject.next(model);
      });
      return;
    }

    if (model.isRemovedAll) {
      this.removeAllXrays(model.reportId).then(() => {
        this.xrayStaffUpdateSubject.next(model);
      });
    }

    // subscribed to cause the execution
    // and wait for the http request to complete
    // then next the subject
    this.getReferredXrayFromServer(model.xrayId).subscribe(res => {
      this.xrayStaffUpdateSubject.next(model);
    });
  }

  private getReferredXrayFromServer(xrayId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.GetReferredXrayRoute + '?xrayId=' + xrayId, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }
        const xray = res.result.patXray as ReferredXrayViewModel;
        this.referredXrayStore.setItem<ReferredXrayViewModel>(xray.xrayId, xray).then(xx => {
          console.log('xray added with id: ' + xx.xrayId);
          sub.next(res);
          sub.complete();
        });
      });
    });
  }

  // when dr signalr updates
  private removeXray(xrayId: string) {
    return this.referredXrayStore.removeItem(xrayId);
  }

  private removeAllXrays(reportId: string) {
    return this.referredXrayStore.iterate<ReferredXrayViewModel, void>((x, k, i) => {
      if (x.patReportId === reportId) {
        this.referredXrayStore.removeItem(x.xrayId);
      }
    });
  }
}
