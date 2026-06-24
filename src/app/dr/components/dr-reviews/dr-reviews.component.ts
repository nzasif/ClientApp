import { Component, OnInit } from '@angular/core';
import { DrReviewViewModel } from '../../models/dr-review-models';
import { DrReviewsService } from '../../services/dr-reviews.service';
import { MatDialog } from '@angular/material/dialog';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-reviews',
  templateUrl: './dr-reviews.component.html',
  styleUrls: ['./dr-reviews.component.scss']
})
export class DrReviewsComponent implements OnInit {

  reviews: DrReviewViewModel[] = null;

  reviewMonth = 7;
  reviewYear = 2020;

  monthsArray: number[] = [];
  yearArray: number[] = [];

  constructor(
    private drReviewService: DrReviewsService,
    private dialog: MatDialog,
    private appResponse: AppService
  ) { }

  ngOnInit(): void {
    for (let y = 2020; y < 2090; y++) {
      this.yearArray.push(y);
    }

    for (let m = 1; m <= 12; m++) {
      this.monthsArray.push(m);
    }

    this.getReviews();
  }

  toggleReportReview(id: string) {
    if (id == null) {
      return;
    }

    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.drReviewService.toggleReportReview(id).subscribe(res => {
          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }
          this.reviews.forEach(rev => {
            if (rev.reviewId === id) {
              rev.isReported = res.result.isReported;
              return;
            }
          });
        });
      }
    });
  }

  getReviews() {
    if (this.reviewMonth > 12 || this.reviewMonth < 1 || this.reviewYear < 2020) {
      this.appResponse.showResponse('Month is not in rage(1-12)', 'error', 5);
      return;
    }

    this.drReviewService.getReviews(this.reviewYear, this.reviewMonth).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      this.reviews = res.result.reviews;
    });
  }
}
