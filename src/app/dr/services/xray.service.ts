import { Injectable } from '@angular/core';
import { XrayViewModel, XrayReferModel } from '../models/xray-models';
import { Subject, Observable } from 'rxjs';
import { IXrayStatusChange } from '../Interfaces/xray-interfaces';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { XraySubmitModel } from '../xray-staff/models/xray-staff-models';

@Injectable({
  providedIn: 'root'
})
export class XrayService {

  private xrayStore: NgForage;
  constructor(
    private readonly ngf: NgForage,
    private readonly api: ServerApiService
  ) {
    this.xrayStore = ngf.clone({storeName: NgForageStores.xrayStore});
  }

  xrayStatusChangeSubject = new Subject<IXrayStatusChange>();

  getPatXrays(reportId: string, isFromServer = false): Observable<IServerResponse> {
    const patXrays: XrayViewModel[] = [];

    return new Observable<IServerResponse>(sub => {
      this.xrayStore.iterate<XrayViewModel, void>((xray, k, i) => {
        if (xray.patReportId === reportId) {
          patXrays.push(xray);
        }
      }).then(() => {
        if (/* patXrays.length > 0 &&  */isFromServer === false) {
          sub.next({status: '200', error: null, result: { patXrays }});
          sub.complete();
          return;
        }

        // bring form server
        this.api.doGet(apiRoutes.ViewPatXraysRoute + '?reportId=' + reportId, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          // save locally
          const xrays: XrayViewModel[] = res.result.patXrays as XrayViewModel[];
          xrays.forEach(x => {
            this.xrayStore.setItem<XrayViewModel>(x.xrayId, x).then(xx => {
              console.log('xray added with id: ' + xx.xrayId);
            });
          }); // foreach ends

          sub.next(res);
          sub.complete();
        }); // api ends
      }); // promise ends
    }); // new Obserble ends
  }

  getPatXray(xrayId: string): Promise<XrayViewModel> {
    return this.xrayStore.getItem(xrayId);
  }

  // bring (directly from server) updated xrays for a specific patReport
  // mostly used with sigalR, when xray staff submit xray
  getXrayFromServer(xrayId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.ViewPatXrayRoute + '?xrayId=' + xrayId, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        // save locally
        const x: XrayViewModel = res.result.patXray;
        this.xrayStore.setItem(x.xrayId, x).then(() => {
          this.nextXrayStatusChangeSubject(x.patReportId, null, false, false, true);
        });

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new Obserble ends
  }

  referPatXray(xray: XrayReferModel): Observable<IServerResponse> {
    // from ViweModel a referModel will be created and send to
    // server, after that it will saved(with origional id) in localstorage as viewModel
    // save this at server
    return new Observable<IServerResponse>(sub => {
      this.api.doPost(apiRoutes.ReferXrayRoute, xray, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        const xrayView: XrayViewModel = {
          xrayId: res.result.xrayId,
          xrayReferredDateTime: res.result.referredDateTime, // from server
          xraySubmitDateTime: 'not yet submitted', // just init
          xrayName: xray.xrayName,
          xrayType: xray.xrayType,
          xrayResult: 'pending',
          xrayFee: 0,
          attachmentUri: 'unknown', // before result submit uri is not available
          patReportId: xray.patReportId
        };

        this.xrayStore.setItem(xrayView.xrayId, xrayView).then(x => {
          console.log('xray added with id: ' + x.xrayId);

          this.nextXrayStatusChangeSubject(x.patReportId, x.xrayId, false, false, false);
        }); /// promis ends

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new observble ends
  }

  // submit result
  submitPatXray(xray: XraySubmitModel): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      const formData = new FormData();

      if (xray.attachmentFile !== undefined) {
        formData.append('attachmentFile', xray.attachmentFile);
      } else {
        formData.append('attachmentFile', null);
      }

      formData.append('xrayId', xray.xrayId);
      formData.append('patReportId', xray.patReportId);
      formData.append('xrayFee', xray.xrayFee.toString());
      formData.append('xrayResult', xray.xrayResult);

      this.api.doPost(apiRoutes.SubmitXrayResultRoute, formData, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        // save as view model
        this.xrayStore.getItem<XrayViewModel>(xray.xrayId).then(x => {
          x.xrayFee = xray.xrayFee;
          x.xrayResult = xray.xrayResult;
          x.attachmentUri = res.result.attachmentUri;

          this.xrayStore.setItem(x.xrayId, x).then(() => {
            console.log('submitted xray saved');
            this.nextXrayStatusChangeSubject(x.patReportId, x.xrayId, false, false, false);
          }); // promise 2 ends
        }); // promise 1 ends

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new observable
  }

  removePatXray(xrayId: string): Observable<IServerResponse> {
    // first remove at server
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.RemoveXrayRoute + '?xrayId=' + xrayId, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        this.xrayStore.getItem<XrayViewModel>(xrayId).then(x => {
          this.xrayStore.removeItem(xrayId).then(() => {
            console.log('xray removed at localStorage with id: ' + xrayId);

            this.nextXrayStatusChangeSubject(x.patReportId, xrayId, true, false, false);
          }); // promise 2 ends
        }); // promise 1 ends
      }); // api ends
    }); // new Observable ends
  }

  // when report is canceled
  // on server all lab xrays will be removed
  // here this method will be called by report service
  // to clear them on localstorage
  removeAllPatXrays(reportId: string) {
    this.xrayStore.iterate<XrayViewModel, void>((xray, k, i) => {
      if (xray.patReportId === reportId) {
        this.xrayStore.removeItem(xray.xrayId);
      }
    }).then(() => {
      console.log('all pat xrays removed of pat reportId: ' + reportId);

      this.nextXrayStatusChangeSubject(reportId, null, false, true, false);
    });
  }

  isXraysPending(reportId: string): Promise<boolean> {
    return this.xrayStore.iterate<XrayViewModel, void>((xray, k, i) => {
      if (xray.patReportId === reportId && xray.xrayResult === 'pending') {
        return xray;
      }
    }).then(t => {
      if (t !== undefined) {
        return Promise.resolve(true);
      }

      return Promise.resolve(false);
    });
  }

  private nextXrayStatusChangeSubject(
    reportId: string, xrayId = null, isRemoved = false, isRemovedAll = false, isFromSignalR = false) {
    this.hasXrays(reportId).then(r => {
      let xrayStatus = null;
      if (r) {
        this.isXraysPending(reportId).then(h => {
          xrayStatus = (h) ? 'pending' : 'done';

          this.xrayStatusChangeSubject.next({
            patReportId: reportId,
            status: xrayStatus,
            xrayId,
            isRemoved,
            isRemovedAll,
            isFromSignalR
          });
        });
        return;
      }
      // may xrayStatus = null
      this.xrayStatusChangeSubject.next({
        patReportId: reportId,
        status: xrayStatus,
        xrayId,
        isRemoved,
        isRemovedAll,
        isFromSignalR
      });
    });
  }

  private hasXrays(reportId: string): Promise<boolean> {
    return this.xrayStore.iterate<XrayViewModel, void>((xray, k, i) => {
      if (xray.patReportId === reportId) {
        return xray;
      }
    }).then(x => {
      if (x !== undefined) {
        return Promise.resolve(true);
      }

      return Promise.resolve(false);
    });
  }
}
