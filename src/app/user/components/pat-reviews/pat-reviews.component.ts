import { Component, OnInit } from '@angular/core';
import { PatReviewViewModel } from '../../models/pat-review-models';
import { PatReviewService } from '../../services/pat-review.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-pat-reviews',
  templateUrl: './pat-reviews.component.html',
  styleUrls: ['./pat-reviews.component.scss']
})
export class PatReviewsComponent implements OnInit {

  allReviews: PatReviewViewModel[] = [];

  constructor(
    private patReviewService: PatReviewService,
    private appResponse: AppService
  ) { }

  ngOnInit(): void {
    this.getAllReviews();

    this.patReviewService.reviewUpdateSubject.subscribe(() => {
      this.getAllReviews();
    });
  }

  removeReview(reviewId) {
    this.patReviewService.removeReview(reviewId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.allReviews = this.allReviews.filter(r => r.patReview.reviewId !== reviewId);
    });
  }

  private getAllReviews() {
    this.patReviewService.getAllReviews().subscribe(res => {
      if (res.error === null) {
        this.allReviews = res.result.allReviews;
        return;
      }

      this.appResponse.showResponse(res.error.message, 'error', 5);
    });
  }
}
