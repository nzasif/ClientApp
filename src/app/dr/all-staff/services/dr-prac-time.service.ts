import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { DrPracTimeViewModel } from '../models/dr-prac-time-models';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';

@Injectable({
  providedIn: 'root'
})
export class DrPracTimeService {

  private drPracTimeStore: NgForage;
  constructor(
    private api: ServerApiService,
    private ngf: NgForage
  ) {
    this.drPracTimeStore = ngf.clone({storeName: NgForageStores.drPracTimeStore});
  }

  getDrPracTimes(fromServer = false): Observable<IServerResponse> {
    const drPracTimes: DrPracTimeViewModel[] = [];

    return new Observable<IServerResponse>(sub => {
      this.drPracTimeStore.iterate<DrPracTimeViewModel, void>((t, k, i) => {
        drPracTimes.push(t);
      }).then(() => {
        if (drPracTimes.length > 0 && fromServer === false) {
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
}
