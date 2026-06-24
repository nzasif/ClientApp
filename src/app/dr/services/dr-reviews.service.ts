import { Injectable } from '@angular/core';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { Observable } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';

@Injectable({
  providedIn: 'root'
})
export class DrReviewsService {

  constructor(
    private api: ServerApiService
  ) { }

  getReviews(year: number, month: number): Observable<IServerResponse> {
    const route = apiRoutes.DrViewReviewsRoute + '?year=' + year + '&month=' + month;

    return this.api.doGet(route, true);
  }

  toggleReportReview(reviewId: string): Observable<IServerResponse> {
    const route = apiRoutes.ToggleReportReviewRoute + '?reviewId=' + reviewId;

    return this.api.doGet(route, true);
  }
}
