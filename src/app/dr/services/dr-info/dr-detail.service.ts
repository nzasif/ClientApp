import { Injectable } from '@angular/core';
import { DrDetailUpdateModel } from '../../models/dr-detail-models';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { DrDetailStoreService } from '../dr-local-storage/dr-detail-store.service';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';

@Injectable({
  providedIn: 'root'
})
export class DrDetailService {

  constructor(
    private drDetailStore: DrDetailStoreService,
    private api: ServerApiService
  ) { }

  getDrShortDetail() {
    return;
  }

  getDrDetails(): Observable<IServerResponse> {
    const drDetail = this.drDetailStore.getDrDetail();

    if (drDetail !== null) {
      console.log('dr detail found at localStorage.');

      return new Observable<IServerResponse>(sub => {
        sub.next({status: '200', error: null, result: {drDetail}});
        sub.complete();
        return;
      });
    }

    return this.api.doGet(apiRoutes.ViewDrDetailRoute, true)
      .pipe(
        tap(res => {
          if (res.error !== null) {
            return;
          }
          console.log('got form server, saving it at localStorge');
          console.log('dr-detail: ' + res.result.drDetail);
          // here we also add to localStorage
          this.drDetailStore.storeDrDetail(res.result.drDetail);
        })
      );
  }

  updateDrDetail(drDetailUpdateModel: DrDetailUpdateModel) {
    return this.api.doPost(apiRoutes.AddOrUpdateDrDetailRoute, drDetailUpdateModel, true)
    .pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }
        console.log('dr detail updated, now adding to localStorage');
        // here we also add to localStorage
        this.updateDrDetailAtLocalStorage(drDetailUpdateModel, res.result.updateDate);
      })
    );
  }

  private updateDrDetailAtLocalStorage(drDetail: DrDetailUpdateModel, updateDate: string) {
    const dr = this.drDetailStore.getDrDetail();

    dr.updateDate = updateDate;
    dr.drAvgCheckTime = drDetail.drAvgCheckTime;
    dr.drQualification = drDetail.drQualification;
    dr.drAvgCheckTime = drDetail.drAvgCheckTime;
    dr.drDescription = drDetail.drDescription;
    dr.drExperience = drDetail.drExperience;
    dr.drSpecialty = drDetail.drSpecialty;
    dr.drFee = drDetail.drFee;
    dr.isVisible = drDetail.isVisible;

    this.drDetailStore.storeDrDetail(dr);
  }

  removeDrInfo() {
    this.drDetailStore.removeDrInfo();
  }
}
