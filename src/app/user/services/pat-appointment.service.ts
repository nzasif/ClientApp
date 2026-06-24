import { Injectable } from '@angular/core';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { AppointmentCreateModel, PatAppointmentDetailViewModel } from '../models/pat-appointment-models';
import { Observable } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { AppointmentViewModel } from 'src/app/dr/assistant/models/appointments-models';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { tap } from 'rxjs/operators';
import { DateTimeService } from 'src/app/shared/services/date-time.service';

@Injectable({
  providedIn: 'root'
})
export class PatAppointmentService {
  private patAppointStore: NgForage;

  constructor(
    private ngf: NgForage,
    private api: ServerApiService,
    private dataTimeService: DateTimeService
  ) {
    this.patAppointStore = ngf.clone({storeName: NgForageStores.patAppointmentStore});
  }

  createAppointment(appoint: AppointmentCreateModel): Observable<IServerResponse> {

    appoint.appointDate = this.dataTimeService.formateCSDate(appoint.appointDate);

    appoint.drPracStartTime = this.dataTimeService.formateCSShortTimeAsCSTime(appoint.drPracStartTime);
    appoint.drPractEndTime = this.dataTimeService.formateCSShortTimeAsCSTime(appoint.drPractEndTime);

    return this.api.doPost(apiRoutes.CreateAppointmentRoute, appoint, true).pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        // const appointId = res.result.appointId as string; // we just have this, from server
      })
    );
  }

  // as appoints could be created through different medias
  // e.g. appoint created with web ui, will not be available in apk
  // offline storage and vice versa
  // so always call to server
  getAllAppointments(): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.PatViewAllAppointmentsRoute, true).pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        const appoints = res.result.patAppoints as PatAppointmentDetailViewModel[];

        appoints.forEach(ap => {
          this.patAppointStore.setItem(ap.appointId, ap);
        });
      })
    );
  }

  cancelAppoint(appointId: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.CancelAppointmentRoute + '?appointId=' + appointId, true).pipe(
      tap(res => {
        if (res.error !== null) {
          if (res.status === '404') {
            this.patAppointStore.removeItem(appointId);
          }
          return;
        }

        this.patAppointStore.removeItem(appointId);
      })
    );
  }

  trachAppoint(appointId: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.TrackAppointmentRoute + '?appointId=' + appointId, true);
  }
}
