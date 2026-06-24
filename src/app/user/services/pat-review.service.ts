import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { tap } from 'rxjs/operators';
import { PatReviewModel } from '../models/pat-review-models';

@Injectable({
  providedIn: 'root'
})
export class PatReviewService {

  private patReviewStore: NgForage;
  constructor(
    private api: ServerApiService,
    private ngf: NgForage,
  ) {
    this.patReviewStore = ngf.clone({storeName: NgForageStores.patReviewStore});
  }

  public reviewUpdateSubject = new Subject();

  getAllReviews(): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.PatGetAllReviewsRoute, true);
  }

  addOrUpdateReview(review: PatReviewModel): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.AddOrUpdatePatReviewRoute, review, true).pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        this.reviewUpdateSubject.next();
      })
    );
  }

  removeReview(reviewId): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.RemovePatReviewRoute + '?reviewId=' + reviewId, true);
  }
}
