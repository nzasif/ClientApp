import { Injectable } from '@angular/core';
import {
  ReferredLabTestViewModel,
  LabTestSubmitModel,
  UpdateLabStaffModel } from '../models/lab-staff-models';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { Observable, Subject } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class LabStaffService {

  private readonly referredLabTestStore: NgForage;
  constructor(
    private ngf: NgForage,
    private api: ServerApiService
  ) {
    this.referredLabTestStore = ngf.clone({storeName: NgForageStores.referredLabTestStore});
  }

  labStaffUpdateSubject = new Subject<UpdateLabStaffModel>();

  getTodayReferredLabTests(d, m, y, drPracTimeName: string): Observable<IServerResponse> {
    const route = encodeURI(`${apiRoutes.GetReferredLabTestsRoute}?d=${d}&m=${m}&y=${y}&drPracTimeName=${drPracTimeName}`);

    return this.api.doGet(route, true).
    pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        // save locally
        const tests = res.result.allReferredLabTests as ReferredLabTestViewModel[];
        tests.forEach(t => {
          this.referredLabTestStore.setItem<ReferredLabTestViewModel>(t.labTestId, t).then(tt => {
            console.log('test added with id: ' + tt.labTestId);
          });
        }); // foreach ends
      })
    ); // api ends
  }

  getTodayReferredLabTestsFromLocalStorage() {
    const labTests: ReferredLabTestViewModel[] = [];
    return this.referredLabTestStore.iterate<ReferredLabTestViewModel, void>((t, k, i) => {
      if (t !== undefined) {
        labTests.push(t);
      }
    }).then(() => {
      return labTests;
    });
  }

  getReferredLabTest(labTestId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {

      this.referredLabTestStore.getItem<ReferredLabTestViewModel>(labTestId).then(labTest => {
        if (labTest !== null) {
          sub.next({status: '200', error: null, result: {labTest}});
          sub.complete();
          return;
        }

        return this.api.doGet(apiRoutes.GetReferredLabTestRoute + '?labTestId=' + labTestId, true).subscribe(res => {
          if (res.error === null) {
            labTest = res.result.labTest as ReferredLabTestViewModel;

            this.referredLabTestStore.setItem<ReferredLabTestViewModel>(labTest.labTestId, labTest).then(tt => {
              console.log('test added with id: ' + tt.labTestId);
              sub.next(res);
              sub.complete();
            });
          }
        });
      });
    });
  }

  submitLabTestResult(model: LabTestSubmitModel): Observable<IServerResponse> {
    const formData = new FormData();
    formData.append('labTestId', model.labTestId);
    formData.append('patReportId', model.patReportId);
    formData.append('attachmentFile', model.attachmentFile);
    formData.append('labTestFee', model.labTestFee.toString());
    formData.append('labTestResult', model.labTestResult);

    return new Observable<IServerResponse>(sub => {
      this.api.doPost(apiRoutes.SubmitLabTestResultsRoute, formData, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        // save submittedTest view
        // prepare it
        // bring its referView
        const testReferView = this.getReferredLabTest(model.labTestId).subscribe(res2 => {
          if (res2.error === null) {
            const t = res2.result.labTest as ReferredLabTestViewModel;

            t.attachmentUri = res.result.attachmentUri;
            t.labTestSubmitDateTime = res.result.submitDate;
            t.labTestFee = model.labTestFee;
            t.labTestResult = model.labTestResult;

            this.referredLabTestStore.setItem(t.labTestId, t).then(tt => {
              console.log('Referred lab test updated with id: ' + tt.labTestId);
            });
          }
        });

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new observle ends
  }

  // called from labSiganlr
  updateLabStaff(model: UpdateLabStaffModel) {
    if (model.isRemoved) {
      this.removeLabTest(model.labTestId).then(() => {
        this.labStaffUpdateSubject.next(model);
      });
      return;
    }

    if (model.isRemovedAll) {
      this.removeAllLabTests(model.reportId).then(() => {
        this.labStaffUpdateSubject.next(model);
      });
      return;
    }

    // subscribed to cause the execution
    this.getReferredLabTestFromServer(model.labTestId).subscribe(res => {
      this.labStaffUpdateSubject.next(model);
    });
  }

  private getReferredLabTestFromServer(labTestId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.GetReferredLabTestRoute + '?labTestId=' + labTestId, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }
        const labTest = res.result.labTest as ReferredLabTestViewModel;

        this.referredLabTestStore.setItem<ReferredLabTestViewModel>(labTest.labTestId, labTest).then(tt => {
          console.log('test added with id: ' + tt.labTestId);
          sub.next(res);
          sub.complete();
        });
      });
    });
  }

  private removeLabTest(labTestId: string) {
    return this.referredLabTestStore.removeItem(labTestId);
  }

  private removeAllLabTests(reportId: string) {
    return this.referredLabTestStore.iterate<ReferredLabTestViewModel, void>((t, k, i) => {
      if (t.patReportId === reportId) {
        this.referredLabTestStore.removeItem(t.labTestId);
      }
    });
  }
}
