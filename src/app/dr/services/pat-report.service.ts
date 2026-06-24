import { Injectable } from '@angular/core';
import { PatReportCreateModel, InitReportViewModel } from '../models/pat-report-models';
import { LabService } from './lab.service';
import { XrayService } from './xray.service';
import {
  IPatDiagnosisReport,
  IReportStatusChange,
  ICurrentReport,
  IPatInitReport } from '../interfaces/pat-report-interfaces';
import { AppointmentService } from '../assistant/services/appointment.service';
import { Subject, Observable } from 'rxjs';
import { NgForage } from 'ngforage';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { DrSignalRService } from './signal-r/dr-signal-r.service';

@Injectable({
  providedIn: 'root'
})
export class PatReportService {

  private initReportStore: NgForage;
  private diagnosisReportStore: NgForage;

  constructor(
    private labService: LabService,
    private xrayService: XrayService,
    private appointmentService: AppointmentService,
    private api: ServerApiService,
    private drSignalR: DrSignalRService,
    private ngf: NgForage
  ) {
    this.initReportStore = ngf.clone({storeName: NgForageStores.initReportStore});
    this.diagnosisReportStore = ngf.clone({storeName: NgForageStores.diagnosisReportStore});
  }

  public reportStatusChangeSubject = new Subject<IReportStatusChange>();
  public currentReportChangeSubject = new Subject<ICurrentReport>();
  public reportCanceledSubject = new Subject<string>();

  // only this method create the report all other methods
  // in reality do update....
  initReport(model: IPatInitReport): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      // check in initReportStore
      this.initReportStore.iterate<InitReportViewModel, InitReportViewModel>((r, k, i) => {
        if (r.appointId === model.appointId) {
          return r;
        }
      }).then(report => {
        if (report !== undefined) {

          this.currentReportChangeSubject.next({
            reportId: report.patReportId,
            appointId: report.appointId
          });

          sub.next({status: '200', error: null, result: {initReport: report}});
          sub.complete();

          // this.appointmentService.insertReportIdIntoAppointment(
          //   report.appointId, report.patReportId);
          return;
        }

        // create one
        const route = apiRoutes.InitPatReportRoute + '?patId=' + model.patId
        + '&appointId=' + model.appointId + '&drPracTimeName=' + model.drPracTimeName;

        this.api.doGet(route, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          const r = res.result.initReport as InitReportViewModel;

          this.initReportStore.setItem(r.patReportId, r).then(initRep => {
            this.currentReportChangeSubject.next({
              reportId: initRep.patReportId,
              appointId: initRep.appointId
            });

            this.appointmentService.insertReportIdIntoAppointment(
              initRep.appointId, initRep.patReportId);

            sub.next(res);
            sub.complete();
          }); // promise 2 ends
        }); // api ends
      }); // promise ends
    }); // new obserble ends
  }

  generateReport(report: PatReportCreateModel): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.initReportStore.getItem<InitReportViewModel>(report.patReportId).then(initReport => {
        if (initReport === null) {
          sub.next({
            status: '400',
            error: {type: 'unknown', message: 'Init report not found, reseting local-storage may help.'},
            result: null
          });
          sub.complete();
          return;
        } // if ends

        this.labService.isLabTestsPending(initReport.patReportId).then(result => {
          if (result === true) {
            sub.next({
              status: '400',
              error: {type: 'unknown', message: 'lab tests are pending.'},
              result: null
            });
            sub.complete();
            return;
          }

          this.xrayService.isXraysPending(initReport.patReportId).then(rslt => {
            if (rslt === true) {
              sub.next({
                status: '400',
                error: {type: 'unknown', message: 'Xrays are pending.'},
                result: null
              });
              sub.complete();
              return;
            }

            // save at server
            this.api.doPost(apiRoutes.GeneratePatReportRoute, report, true).subscribe(res => {
              if (res.error !== null) {
                sub.next(res);
                sub.complete();
                return;
              }

              this.appointmentService.changeAppointmentStatus(
                initReport.appointId, 'done'
              ).subscribe(res2 => {
                if (res2.error !== null) {
                  console.log(res2.error.message);
                  return;
                }
                console.log('appoint status setted to done');
                this.drSignalR.updatePharmacyStaff(initReport.patReportId, false);
                this.drSignalR.updateAccountant(initReport.paymentId, false);
                return;
              });

              console.log('after return');
              sub.next(res);
              sub.complete();
            }); // api ends (save at server) and save at local
          }); // promise 3 ends (check pending xrays)
        }); // promise 2 ends (checking pending labTests)
      }); // promise 1 ends (get init report form localStorage)
    }); // new observle ends
  }

  getInitReportByAppointId(appointId: string): Promise<InitReportViewModel> {
    return this.initReportStore.iterate<InitReportViewModel, InitReportViewModel>((r, k, i) => {
      if (r.appointId === appointId) {
        return r;
      }
    }).then(report => {
      return Promise.resolve(report);
    });
  }

  getInitReport(reportId: string): Promise<InitReportViewModel> {
    return this.initReportStore.getItem<InitReportViewModel>(reportId);
  }

  getTodayDiagnosisReport(reportId: string): Promise<IPatDiagnosisReport> {
    return this.diagnosisReportStore.getItem(reportId);
  }

  // always return from server
  //
  getReportDetail(reportId: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.ViewPatReportRoute + '?reportId=' + reportId, true);
  }

  // set isPending to true
  reOpenReport(reportId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.initReportStore.getItem<InitReportViewModel>(reportId).then(r => {
        if (r !== null && r.isPending) {
          // no need to reopen
          console.log('report was already pending');

          sub.next({status: '200', error: null, result: { reOpened: true }});
          sub.complete();
          return;
        }

        // if not, first reopen at server
        this.api.doGet(apiRoutes.ReOpenReportRoute + '?reportId=' + reportId, true)
        .subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          // reopen at localStorage
          r.isPending = true;
          this.initReportStore.setItem(r.patReportId, r).then(rr => {
            this.reportStatusChangeSubject.next({
              reportId: rr.patReportId,
              isPending: true
            });

            // this one will became the current appoint
            this.appointmentService.changeAppointmentStatus(r.appointId, 'current').subscribe(res2 => {
              if (res2.error !== null) {
                console.log('appoint status to current when report is reopened');
              }
            });
          }); // initReport store .setItem() promise ends

          sub.next(res);
          sub.complete();
        }); // subscribe ends
      }); // initReportStore.getItem() promise 1 ends
    }); // new observable() ends
  }

  removeReport(reportId: string): Observable<IServerResponse> {
    // remove at server
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.CancelReportRoute + '?reportId=' + reportId, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        //
        this.diagnosisReportStore.removeItem(reportId);
        //
        this.labService.removeAllPatLabTests(reportId);
        //
        this.xrayService.removeAllPatXrays(reportId);
        //
        this.initReportStore.getItem<InitReportViewModel>(reportId).then(report => {
          this.appointmentService.changeAppointmentStatus(report.appointId, 'pending').subscribe(res2 => {
            if (res2.error !== null) {
              console.log(res2.error.message);
            }
          });
          // now also delete init report
          this.initReportStore.removeItem(reportId).then(() => {
            this.drSignalR.updateAccountant(report.paymentId, true);
            this.drSignalR.updatePharmacyStaff(reportId, true);
          });
        });
      });
    });
  }

  // save locally
  saveDiagnosisReport(diagnosisReport: IPatDiagnosisReport) {
    this.diagnosisReportStore.setItem(diagnosisReport.patReportId, diagnosisReport)
    .then(diagReport => {
      console.log('diagnosis report saved');
    }); // set diagReport ends
  }
}
