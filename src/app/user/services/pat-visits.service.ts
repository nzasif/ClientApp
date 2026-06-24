import { Injectable } from '@angular/core';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';

@Injectable({
  providedIn: 'root'
})
export class PatVisitsService {

  constructor(
    private api: ServerApiService,
  ) {}

  getAllVisitedDrsInfo() {
    return this.api.doGet(apiRoutes.GetAllVisitedDrsRoute, true);
  }

  viewPayment(paymentId: string) {
    return this.api.doGet(apiRoutes.PatViewPaymentRoute + '?paymentId=' + paymentId, true);
  }
}
