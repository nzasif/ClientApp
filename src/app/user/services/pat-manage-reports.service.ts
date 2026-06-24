import { Injectable } from '@angular/core';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { Observable } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { tap } from 'rxjs/operators';
import { PatReportViewModel } from 'src/app/dr/models/pat-report-models';

@Injectable({
  providedIn: 'root'
})
export class PatManageReportsService {

  // private patReportStore: NgForage;
  // private lastUpdateDateKey = 'lastUpdateDateKey';

  constructor(
    private api: ServerApiService,
    // private ngf: NgForage
  ) {
    // this.patReportStore = ngf.clone({storeName: NgForageStores.patReportStore});
  }

  getAllReports(): Observable<IServerResponse> {
    // const todayDate = new Date();
    return this.api.doGet(apiRoutes.PatGetAllReportsRoute, true);
    // return new Observable<IServerResponse>(sub => {

    //   // this.patReportStore.getItem<Date>(this.lastUpdateDateKey).then(date => {
    //   //   if (date !== null) {
    //   //     if (date.getDate() !== todayDate.getDate() && date.getMonth() !== todayDate.getMonth()) {
    //   //       this.getAllReportsFromServer();
    //   //     }
    //   //   }
    //   // });
    // });
  }

  viewReportDetail(reportId: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.PatViewReportRoute + '?reportId=' + reportId, true);
  }

  deleteReport(reportId: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.PatDeleteReportRoute + '?reportId=' + reportId, true);
  }

  recoverReport(reportId: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.PatRecoverReportRoute + '?reportId=' + reportId, true);
  }

  toggleReportVisibility(reportId): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.PatToggleReportVisibilityRoute + '?reportId=' + reportId, true);
  }

  // private getAllReportsFromServer() {
  //   return this.api.doGet(apiRoutes.PatGetAllReportsRoute, true).pipe(
  //     tap(res => {
  //       if (res.error !== null) {
  //         return;
  //       }
  //       const patAllReports: PatReportViewModel[] = res.result.
  //     })
  //   );
  // }

  // private getAllReportsFromLocalStore() {
  // }
}
