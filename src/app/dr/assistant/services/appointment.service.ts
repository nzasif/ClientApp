import { Injectable } from '@angular/core';
import { AppointmentShortViewModel,
  AppointmentViewModel,
  AppointStatus,
} from '../models/appointments-models';
import { Subject, Observable } from 'rxjs';
import { IChangeAppointmentStatus, IPatDetail, IReportIdInserted } from '../interfaces/appointment-interfaces';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { IServerResponse } from 'src/app/shared/interfaces/server-respose-interfaces';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { tap } from 'rxjs/operators';
import { InitReportViewModel } from '../../models/pat-report-models';
import { LabTestViewModel } from '../../models/lab-tests-models';
import { XrayViewModel } from '../../models/xray-models';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  private appointStore: NgForage;
  private initReportStore: NgForage;
  private labTestStore: NgForage;
  private xrayStore: NgForage;

  constructor(
    private api: ServerApiService,
    private dateTimeService: DateTimeService,
    private ngf: NgForage
  ) {
    this.appointStore = ngf.clone({storeName: NgForageStores.appointStore});
    // when refreshing from server
    // insert report id, and update lab/xray status
    // as these things are not saved at server
    this.initReportStore = ngf.clone({storeName: NgForageStores.initReportStore});
    this.labTestStore = ngf.clone({storeName: NgForageStores.labTestStore});
    this.xrayStore = ngf.clone({storeName: NgForageStores.xrayStore});
  }

  public currentAppointmentSubject = new Subject<AppointmentViewModel>();
  public appointmentStatusChangeSubject = new Subject<IChangeAppointmentStatus>();
  public reportIdInsertedSubject = new Subject<IReportIdInserted>();

  // used at assistant module
  searchAppointments(d, m, y, drPracTimeName): Observable<IServerResponse> {
    const route = `${apiRoutes.DrSearchAppointmentsRoute}?d=${d}&m=${m}&y=${y}&drPracTimeName=${drPracTimeName}`;
    return this.api.doGet(route, true);
    // request the server
  }

  getTodayAppointments(drPracTimeName: string, isFromServer = false): Observable<IServerResponse> {
    const todayAppoints: AppointmentViewModel[] = [];
    // first look at localStorage if not found then
    return new Observable<IServerResponse>(sub => {
      this.appointStore.iterate<AppointmentViewModel, void>((ap, k, index) => {
        if (ap.drPracTimeName === drPracTimeName) {
          todayAppoints.push(ap);
        }
      }).then(() => {
        if (todayAppoints.length > 0 && isFromServer === false) {
          sub.next({
            status: '200',
            error: null,
            result: { todayAppoints }
          });
          sub.complete();
          return;
        }

        // api call
        const route = apiRoutes.GetTodayAppointmentsRoute + '?drPracTimeName=' + drPracTimeName;
        this.api.doGet(route, true).subscribe(res => {
          if (res.error !== null) {
            // fallback to localstorage
            if (res.status === 'offline' && todayAppoints.length > 0) {
              res = {status: 'offline', error: null, result: { todayAppoints }};
            }

            sub.next(res);
            sub.complete();

            return;
          }

          /// save locally
          const appoints = res.result.todayAppoints as AppointmentViewModel[];

          // if isFromServer but we have already some in localstorage
          // scan if we get the same from server donot replace our existing ones
          // with those ones, cause reportId and lab/xray status will goes, as
          // these are not saved at server.
          // if we have new ones save them and push to the already retrieved array
          if (todayAppoints.length > 0) {
            console.log(todayAppoints);
            appoints.forEach(a => {
              if (todayAppoints.find(ap => ap.appointId === a.appointId) === undefined) {
                this.appointStore.setItem(a.appointId, a).then(ap => {
                  todayAppoints.push(a);
                  console.log(appoints);
                  console.log(todayAppoints);
                });
              }
            });
          }

          // if we have empty array, then all of them from server are new,
          // sava them and push to existing empty array
          if (todayAppoints.length < 1) {
            appoints.forEach(a => {
              this.appointStore.setItem(a.appointId, a).then(ap => {
                todayAppoints.push(a);
              });
            }); // foreach ends
          }

          // wait to finish the above process
          setTimeout(() => {
            res.result.todayAppoints = todayAppoints;
            sub.next(res);
            sub.complete();
          }, 2000);

          // add Saved date
          this.appointStore.setItem(NgForageStores.appointsLastSavedDateKey, new Date());
        }); // api ends
      }); // promise ends
    }); // new Obsrble ends
    // request the server
  }

  getAppointment(appointId: string): Observable<IServerResponse> {
    // first look at localStorage if not found then
    return new Observable<IServerResponse>(sub => {
      this.appointStore.getItem<AppointmentViewModel>(appointId).then(appointDetail => {
        if (appointDetail !== null) {
          sub.next({status: '200', error: null, result: {appointDetail}});
          sub.complete();
          return;
        }

        // find at server
        this.api.doGet(apiRoutes.GetAppointmentDetailRoute + '?appointId=' + appointId, true)
        .subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return ;
          }

          this.appointStore.setItem(res.result.appointDetail, appointId);
          sub.next(res);
          sub.complete();
          return;
        });
      });
    });
  }

  // get all appointments of a dr.
  // not just of one particular date/taime
  getTotalAppointmentsOverView(): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.GetAppointmentsCountRoute, true);
  }

  // for local changing, on the server, apoint status auto changes with report process,
  // or rejection/unrejection, by refering labTests and xrays
  changeAppointmentStatus(appointmentId: string, status: string): Observable<IServerResponse> {
    //
    const route = apiRoutes.ChangeAppointStatusRoute + '?appointId=' + appointmentId + '&status=' + status;
    return this.api.doGet(route, true).pipe(
      tap(res => {
        if (res.error !== null) {
          if (res.status === '404') {
            this.appointStore.removeItem(appointmentId);
          }
          return;
        }

        this.appointStore.getItem<AppointmentViewModel>(appointmentId).then(ap => {
          if (ap !== null) {
            ap.appointStatus = status;

            this.appointStore.setItem(ap.appointId, ap).then(() => {
              this.appointmentStatusChangeSubject.next({appointId: ap.appointId, appointStatus: status});
            });
          }
        });
      })
    );
  }

  // used for UI updation
  changeAppointmentLabStatus(reportId: string, labStatus: string) {
    console.log(reportId);
    this.appointStore.iterate<AppointmentViewModel, AppointmentViewModel>((app, k, i) => {
      if (app.reportId === reportId) {
        return app;
      }
    }).then(ap => {
      if (ap !== undefined) {
        ap.labStatus = labStatus;

        this.appointStore.setItem(ap.appointId, ap).then(() => {
          console.log('appointment lab status changed: status = ' + status);
        });
      }
    });
  }

  // used for UI updation
  changeAppointmentXrayStatus(reportId: string, xrayStatus: any) {
    this.appointStore.iterate<AppointmentViewModel, AppointmentViewModel>((app, k, i) => {
      if (app.reportId === reportId) {
        return app;
      }
    }).then(ap => {
      if (ap !== undefined) {
        ap.xrayStatus = xrayStatus;

        this.appointStore.setItem(ap.appointId, ap).then(() => {
          console.log('appointment xray status changed: status = ' + status);
        });
      }
    });
  }

  insertReportIdIntoAppointment(appointId: string, reportId: string) {
    this.appointStore.iterate<AppointmentViewModel, AppointmentViewModel>((app, k, i) => {
      if (app.appointId === appointId) {
        return app;
      }
    }).then(ap => {
      if (ap !== undefined) {
        ap.reportId = reportId;

        this.appointStore.setItem(ap.appointId, ap).then(() => {
          // for update UI (pat-q-component)
          // so on the pat q, i can show a button says 'view report'
          this.reportIdInsertedSubject.next({
            patReportId: reportId,
            appointId
          });
          console.log('reportId to appointment is added: = ' + reportId);
        });
      }
    });
  }

  rejectAppointment(appointId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.RejectAppointmentRoute + '?appointId=' + appointId, true).subscribe(res => {
        if (res.error !== null) {
          if (res.status === '404') {
            this.appointStore.removeItem(appointId);
          }

          sub.next(res);
          sub.complete();

          return;
        }

        // change at localStorage
        this.appointStore.getItem<AppointmentViewModel>(appointId).then(ap => {
          if (ap === null) {
            return;
          }

          ap.appointStatus = AppointStatus.rejected;
          ap.isRejected = true;
          // after change save back
          this.appointStore.setItem(ap.appointId, ap).then(app => {
            this.appointmentStatusChangeSubject.next({ appointId, appointStatus: app.appointStatus });
          });
        });

        sub.next(res);
        sub.complete();
      });
    });
  }


  unRejectAppointment(appointId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.UnRejectAppointmentRoute + '?appointId=' + appointId, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        // change at localStorage
        this.appointStore.getItem<AppointmentViewModel>(appointId).then(ap => {
          if (ap === null) {
            return;
          }

          ap.appointStatus = AppointStatus.pending;
          ap.isRejected = false;

          this.appointStore.setItem(ap.appointId, ap).then(app => {
            this.appointmentStatusChangeSubject.next({ appointId, appointStatus: app.appointStatus });
          });
        });

        sub.next(res);
        sub.complete();
      });
    });
  }

  getPatDetail(appointId: string): Promise<IPatDetail> {
    return this.appointStore.getItem<AppointmentViewModel>(appointId).then(appointment => {
      if (appointment === null) {
        return Promise.resolve(null);
      }

      const patDetail: IPatDetail = {
        patId: appointment.patId,
        appointId: appointment.appointId,
        patName: appointment.patName,
        patAge: appointment.patDOB,
        patGender: appointment.patGender,
        patPhoneNumber: appointment.patPhoneNumber,
        patAddress: appointment.patAddress,
        profilePicUri: appointment.profilePicUri
      };

      return Promise.resolve(patDetail);
    });
  }

  getAllPatIds(): Promise<string[]> {
    const idsArray: string[] = [];

    return this.appointStore.iterate<AppointmentViewModel, void>((p, k, i) => {
      if (p !== null) {
        idsArray.push(p.patId);
      }
    }).then(() => {
      return Promise.resolve(idsArray);
    });
  }
}
