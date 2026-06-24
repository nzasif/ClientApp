import { Injectable } from '@angular/core';
import { PatMedHistoryViewModel } from '../models/pat-report-models';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { Observable } from 'rxjs';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';

@Injectable({
  providedIn: 'root'
})
export class PatMedHistoryService {

  private patMedHistoryStore: NgForage;

  isHistoryCheckedKey = 'isHistoryCheckedKey';

  constructor(
    private ngf: NgForage,
    private api: ServerApiService
  ) {
    this.patMedHistoryStore = ngf.clone({storeName: NgForageStores.patMedHistoryStore});
  }

  getPatMedHistory(patId: string): Observable<IServerResponse> {
    // retriev from server
    return new Observable<IServerResponse>(sub => {
      this.patMedHistoryStore.getItem<PatMedHistoryViewModel[]>(patId).then(patMedHistory => {
        if (patMedHistory !== null) {
          sub.next({status: '200', result: {patMedHistory}, error: null});
          sub.complete();
          return;
        }

        this.api.doGet(apiRoutes.GetPatMedHistoryRoute + '?patId=' + patId, true).subscribe(res => {
          if (res.error !== null) {
            if (res.status === '404') {
              // to stop calling server each time appoint is clicked
              // as history not available
              this.patMedHistoryStore.setItem(patId, []);
            }

            sub.next(res);
            sub.complete();
            return;
          }

          this.patMedHistoryStore.setItem(patId, res.result.patMedHistory);

          sub.next(res);
          sub.complete();
        }); // api ends
      }); // promise 1 ends
    }); // new obserble ends
  }
}
