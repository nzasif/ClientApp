import { Injectable } from '@angular/core';
import { LabTestViewModel, LabTestReferModel } from '../models/lab-tests-models';
import { Subject, Observable } from 'rxjs';
import { ILabStatusChange } from '../interfaces/lab-interfaces';
import { LabTestSubmitModel } from '../lab-staff/models/lab-staff-models';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { LabStaffService } from '../lab-staff/services/lab-staff.service';

@Injectable({
  providedIn: 'root'
})
export class LabService {

  private labTestStore: NgForage;

  constructor(
    private readonly ngf: NgForage,
    private readonly api: ServerApiService,
    private readonly labStaffService: LabStaffService
  ) {
    this.labTestStore = ngf.clone({storeName: NgForageStores.labTestStore});
  }

  labStatusChangeSubject = new Subject<ILabStatusChange>();

  getPatLabTests(reportId: string, isFromServer = false): Observable<IServerResponse> {
    const patLabTests: LabTestViewModel[] = [];
    return new Observable<IServerResponse>(sub => {
      this.labTestStore.iterate<LabTestViewModel, void>((test, k, i) => {
        if (test.patReportId === reportId) {
          patLabTests.push(test);
        }
      }).then(() => {
        // only fromServer if explicitly said
        if (/* patLabTests.length > 0 &&  */isFromServer === false) {
          sub.next({status: '200', error: null, result: { patLabTests }});
          sub.complete();
          return;
        }

        // bring form server
        this.api.doGet(apiRoutes.ViewLabTestsRoute + '?reportId=' + reportId, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          // save locally
          const tests: LabTestViewModel[] = res.result.patLabTests as LabTestViewModel[];
          tests.forEach(t => {
            this.labTestStore.setItem<LabTestViewModel>(t.labTestId, t).then(tt => {
              console.log('test added with id: ' + t.labTestId);
            });
          }); // foreach ends

          sub.next(res);
          sub.complete();
        }); // api ends
      }); // promise ends
    }); // new Obserble ends
  }

  // bring (directly from server) updated labTests for a specific patReport
  // mostly used with sigalR, when drLabStaff submit test
  getPatLabTestFromServer(labTestId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.ViewLabTestRoute + '?labTestId=' + labTestId, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        // save locally
        const t: LabTestViewModel = res.result.patLabTest;
        this.labTestStore.setItem(t.labTestId, t).then(() => {

          // wait for a few seconds (to let complete the above save process)
          // then call nextLabStatusChangeSubject()
          setTimeout(() => {
            // in this case it is from signalR
            // so don't need to update Staff (as this is sent by staff)
            this.nextLabStatusChangeSubject(t.patReportId, null, false, false, true);
          }, 200);
        });

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new Obserble ends
  }

  getPatLabTest(labTestId: string): Promise<LabTestViewModel> {
    return this.labTestStore.getItem(labTestId);
  }

  referPatLabTest(labTest: LabTestReferModel): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.api.doPost(apiRoutes.ReferLabTestsRoute, labTest, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        const labTestView: LabTestViewModel = {
          labTestId: res.result.labTestId,
          labTestReferDateTime: res.result.referredDate, // from server
          labTestName: labTest.labTestName,
          labTestResult: 'pending',
          labTestFee: 0,
          labTestSubmitDateTime: 'not yet submitted', // just init
          attachmentUri: 'unknown', // before result submit uri is not available
          patReportId: labTest.patReportId
        };

        this.labTestStore.setItem(labTestView.labTestId, labTestView).then(t => {
          console.log('test added with id: ' + t.labTestId);

          this.nextLabStatusChangeSubject(t.patReportId, t.labTestId, false, false, false);
        }); /// promis ends

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new observble ends
  }

  // submit result
  submitPatLabTest(labTest: LabTestSubmitModel): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      const formData = new FormData();

      if (labTest.attachmentFile !== undefined) {
        formData.append('attachmentFile', labTest.attachmentFile);
      } else {
        formData.append('attachmentFile', null);
      }

      formData.append('labTestId', labTest.labTestId);
      formData.append('patReportId', labTest.patReportId);
      formData.append('labTestFee', labTest.labTestFee.toString());
      formData.append('labTestResult', labTest.labTestResult);

      this.api.doPost(apiRoutes.SubmitLabTestResultsRoute, formData, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        // save as view model
        this.labTestStore.getItem<LabTestViewModel>(labTest.labTestId).then(t => {
          t.labTestFee = labTest.labTestFee;
          t.labTestResult = labTest.labTestResult;
          t.attachmentUri = res.result.attachmentUri;

          this.labTestStore.setItem(t.labTestId, t).then(() => {
            console.log('submitted labtest saved');
            // labTestId for signalr
            this.nextLabStatusChangeSubject(t.patReportId, t.labTestId, false, false, false);
          }); // promise 2 ends
        }); // promise 1 ends

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new observable
  }

  removePatLabTest(labTestId: string): Observable<IServerResponse> {
    // first remove at server
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.RemoveLabTestRoute + '?labTestId=' + labTestId, true).subscribe(res => {
        if (res.error !== null && res.status !== '404') {
          sub.next(res);
          sub.complete();
          return;
        }

        this.labTestStore.getItem<LabTestViewModel>(labTestId).then(t => {
          this.labTestStore.removeItem(labTestId).then(() => {
            console.log('removed at localStorage with id: ' + labTestId);

            this.nextLabStatusChangeSubject(t.patReportId, labTestId, true, false);

            sub.next(res);
            sub.complete();
          }); // promise 2 ends
        }); // promise 1 ends
      }); // api ends
    }); // new Observable ends
  }

  // when report is canceled
  // on server all lab tests will be removed
  // here this method will be called by report service
  // to clear them on localstorage too.
  removeAllPatLabTests(reportId: string) {
    this.labTestStore.iterate<LabTestViewModel, void>((test, k, i) => {
      if (test.patReportId === reportId) {
        this.labTestStore.removeItem(test.labTestId);
      }
    }).then(() => {
      this.nextLabStatusChangeSubject(reportId, null, false, true, false);
    });
  }

  isLabTestsPending(reportId: string): Promise<boolean> {
    return this.labTestStore.iterate<LabTestViewModel, void>((test, k, i) => {
      if (test.patReportId === reportId && test.labTestResult === 'pending') {
        return test;
      }
    }).then(t => {
      if (t !== undefined) {
        return Promise.resolve(true);
      }

      return Promise.resolve(false);
    });
  }

/**
 * nexting labStatusSubject
 * @param reportId the reportId for which to check lab status
 */
  private nextLabStatusChangeSubject(
    reportId: string, labTestId: string = null, isRemoved = false, isRemovedAll = false, isFromSignalR = false) {
    // check if there is any labTest exist,
    this.hasLabTests(reportId).then(has => {
      let labStatus = null;
      if (has) {
        this.isLabTestsPending(reportId).then(r => {
          labStatus = (r) ? 'pending' : 'done';

          this.labStatusChangeSubject.next({
            patReportId: reportId,
            status: labStatus,
            labTestId,
            isRemoved,
            isRemovedAll,
            isFromSignalR
          });
        });
        return;
      }
      // may labStatus = null
      // null means => neither lab test are referred nor submitted
      // send null when report is canceled
      this.labStatusChangeSubject.next({
        patReportId: reportId,
        status: labStatus,
        labTestId,
        isRemoved,
        isRemovedAll,
        isFromSignalR
      });
    });
  }

  private hasLabTests(reportId: string): Promise<boolean> {
    return this.labTestStore.iterate<LabTestViewModel, void>((test, k, i) => {
      if (test.patReportId === reportId) {
        return test;
      }
    }).then(t => {
      if (t !== undefined) {
        return Promise.resolve(true);
      }

      return Promise.resolve(false);
    });
  }
}
