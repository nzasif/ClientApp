import { Injectable } from '@angular/core';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { Observable } from 'rxjs';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { DrPracTimeViewModel, DrPracTimeCreateModel } from '../models/clinic-detail-models';
import { tap } from 'rxjs/operators';
import { DateTimeService } from 'src/app/shared/services/date-time.service';

@Injectable({
  providedIn: 'root'
})
export class DrPracTimeService {

  private drPracTimeStore: NgForage;
  constructor(
    private ngf: NgForage,
    private api: ServerApiService,
    private dateTimeService: DateTimeService
  ) {
    this.drPracTimeStore = ngf.clone({storeName: NgForageStores.drPracTimeStore});
  }

  getDrPracTimes(): Observable<IServerResponse> {
    const drPracTimes: DrPracTimeViewModel[] = [];

    return new Observable<IServerResponse>(sub => {
      this.drPracTimeStore.iterate<DrPracTimeViewModel, void>((t, k, i) => {
        drPracTimes.push(t);
      }).then(() => {
        if (drPracTimes.length > 0) {
          sub.next({status: '200', result: { drPracTimes }, error: null});
          sub.complete();
          return;
        }

        this.api.doGet(apiRoutes.GetDrPracTimesRoute, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          // save locally
          const ts = res.result.drPracTimes as DrPracTimeViewModel[];

          ts.forEach(t => {
            this.drPracTimeStore.setItem(t.drPracTimeName, t).then(tt => {
              console.log('time saved locally with name: ' + tt.drPracTimeName);
            });
          });

          sub.next(res);
          sub.complete();
        }); // api ends
      }); // promise 1 (iterate) ends
    }); // new obserble ends
  }

  getDrPracTime(drPracTimeName: string): Promise<DrPracTimeViewModel> {
    return this.drPracTimeStore.getItem(drPracTimeName);
  }

  getCurrentPracTime(): Promise<DrPracTimeViewModel> {
    const currentHours = new Date(Date.now()).getHours();
    // time is retured as .ToShortTimeString()
    return this.drPracTimeStore.iterate<DrPracTimeViewModel, DrPracTimeViewModel>((t, k, i) => {

      const array = t.drPracStartTime.split(':');

      let startHrs = Number(array[0]);
      let endHrs = Number(array[1].split(' ')[0]);

      if (t.drPracStartTime.includes('pm') && startHrs !== 12) {
        startHrs += 12;
      }

      if (t.drPracEndTime.includes('pm') && endHrs !== 12) {
        endHrs += 12;
      }

      if (currentHours >= startHrs && currentHours <= endHrs) {
        return t;
      }
    }).then(t => {
      return Promise.resolve(t);
    });
  }

  addDrPracTime(drPracTime: DrPracTimeCreateModel): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.isDrPracTimeExist(drPracTime.drPracTimeName).then(r => {
        if (r) {
          sub.next({status: '400', result: null, error: {type: 'duplicate', message: 'duplicate time.'}});
          sub.complete();
          return;
        }

        const start24hrTime = drPracTime.drPracStartTime;
        const end24hrTime = drPracTime.drPracEndTime;

        drPracTime.drPracStartTime = this.dateTimeService.formateCSTime(start24hrTime);
        drPracTime.drPracEndTime = this.dateTimeService.formateCSTime(end24hrTime);
        //
        this.api.doPost(apiRoutes.AddDrPracTimeRoute, drPracTime, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();

            return;
          }

          const drPracTimeView: DrPracTimeViewModel = {
            drPracTimeId: res.result.drPracTimeId,
            drPracTimeName: drPracTime.drPracTimeName,
            drPracStartTime: this.dateTimeService.formateAsShortTime(start24hrTime),
            drPracEndTime: this.dateTimeService.formateAsShortTime(end24hrTime),
            drMaxAppointments: drPracTime.drMaxAppointments,
          };

          this.drPracTimeStore.setItem(drPracTimeView.drPracTimeName, drPracTimeView).then(drH => {
            console.log('time added, with name: ' + drH.drPracTimeName);
            sub.next(res);
            sub.complete();
          }); // set promise ends
        });
      }); // duplicat check ends
    }); // new Obsrver ends
  }

  removePracTime(drPracTimeName: string): Observable<IServerResponse> {
    const route = apiRoutes.DeleteDrPracTimeRoute + '?drPracTimeName=' + drPracTimeName;

    return this.api.doGet(route, true).pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        this.drPracTimeStore.removeItem(drPracTimeName).then(() => {
          console.log('time removed, with id: ' + drPracTimeName);
        });
      })
    );
  }

  private isDrPracTimeExist(drPracTimeName: string): Promise<boolean> {
    return this.drPracTimeStore.getItem<DrPracTimeViewModel>(drPracTimeName)
    .then(t => {
      if (t !== null) {
        return Promise.resolve(true);
      }

      return Promise.resolve(false);
    });
  }

  private formateTime(pracTime: string) {
    // hh-mm => 1<>23-00<>30
  }
}
