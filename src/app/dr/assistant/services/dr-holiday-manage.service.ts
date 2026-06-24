import { Injectable } from '@angular/core';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { Observable } from 'rxjs';
import { NgForage } from 'ngforage';
import { DrHolidayViewModel, DrHolidayCreateModel, DrHolidayUpdateModel } from '../models/clinic-detail-models';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DrHolidayManageService {

  private drHolidayStore: NgForage;
  constructor(
    private ngf: NgForage,
    private api: ServerApiService
  ) {
    this.drHolidayStore = ngf.clone({storeName: NgForageStores.drHolidayStore});
  }

  getDrHolidays(): Observable<IServerResponse> {
    const drHolidays: DrHolidayViewModel[] = [];

    return new Observable<IServerResponse>(sub => {
      this.drHolidayStore.iterate<DrHolidayViewModel, void>((t, k, i) => {
        drHolidays.push(t);
      }).then(() => {
        if (drHolidays.length > 0) {
          sub.next({status: '200', result: { drHolidays }, error: null});
          sub.complete();
          return;
        }

        this.api.doGet(apiRoutes.GetDrHolidaysRoute, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          // save locally
          const hs = res.result.drHolidays as DrHolidayViewModel[];

          hs.forEach(h => {
            this.drHolidayStore.setItem(h.drHolidayName, h).then(hh => {
              console.log('time saved locally with name: ' + hh.drHolidayName);
            });
          });

          sub.next(res);
          sub.complete();
        }); // api ends
      }); // promise 1 (iterate) ends
    }); // new obserble ends
  }

  getHoliday(drHolidayId: string): Promise<DrHolidayViewModel> {
    return this.drHolidayStore.getItem(drHolidayId);
  }

  addHoliday(holidayCreate: DrHolidayCreateModel): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.isHolidayExist(holidayCreate.drHolidayName).then(r => {
        if (r) {
          sub.next({status: '400', result: null, error: {type: 'duplicate', message: 'duplicate holiday.'}});
          sub.complete();
          return;
        }

        //
        this.api.doPost(apiRoutes.AddDrHolidayRoute, holidayCreate, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();

            return;
          }

          const holidayView: DrHolidayViewModel = {
            drHolidayName: holidayCreate.drHolidayName,
            drHolidayId: res.result.drHolidayId,
            entryDate: res.result.entryDate
          };

          this.drHolidayStore.setItem(holidayView.drHolidayId, holidayView).then(drH => {
            sub.next(res);
            sub.complete();
            console.log('holiday added, with id: ' + drH.drHolidayId);
          }); // set promise ends
        });
      }); // duplicat check ends
    }); // new Obsrver ends
  }

  removeHoliday(drHolidayId: string): Observable<IServerResponse> {
    const route = apiRoutes.DeleteDrHolidayRoute + '?drHolidayId=' + drHolidayId;

    return this.api.doGet(route, true).pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        this.drHolidayStore.removeItem(drHolidayId).then(() => {
          console.log('holiday removed, with id: ' + drHolidayId);
        });
      })
    );
  }

  private isHolidayExist(drHolidayName: string): Promise<boolean> {
    return this.drHolidayStore.iterate<DrHolidayViewModel, DrHolidayViewModel>((h, k, i) => {
      if (h.drHolidayName === drHolidayName) {
        return h;
      }
    }).then(hh => {
      if (hh !== undefined) {
        return Promise.resolve(true);
      }

      return Promise.resolve(false);
    });
  }
}
