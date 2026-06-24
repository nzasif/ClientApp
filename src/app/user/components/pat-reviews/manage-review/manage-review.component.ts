import { Component, OnInit, Input } from '@angular/core';
import { PatReviewService } from 'src/app/user/services/pat-review.service';
import { FormGroup, FormControl } from '@angular/forms';
import { PatReviewModel } from 'src/app/user/models/pat-review-models';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-manage-review',
  templateUrl: './manage-review.component.html',
  styleUrls: ['./manage-review.component.scss']
})
export class ManageReviewComponent implements OnInit {

  @Input() set Review(rev: PatReviewModel) {
    console.log(rev);
    if (rev === null) {
      return;
    }

    this.reviewId.setValue(rev.reviewId);
    this.reviewText.setValue(rev.reviewText);
    this.rating.setValue(rev.rating);
  }

  @Input() set DrId(id: string) {
    this.drId.setValue(id);
  }

  inProcess = false;

  constructor(
    private patReviewService: PatReviewService,
    private appResponse: AppService
  ) { }

  //#region reviewForm
  reviewForm = new FormGroup({
    reviewId: new FormControl('', {}),
    drId: new FormControl('', {}),
    reviewText: new FormControl('', {}),
    rating: new FormControl('', {}),
    });

  get reviewId() {
    return this.reviewForm.get('reviewId');
  }

  get drId() {
    return this.reviewForm.get('drId');
  }

  get reviewText() {
    return this.reviewForm.get('reviewText');
  }

  get rating() {
    return this.reviewForm.get('rating');
  }
//#endregion

  ngOnInit(): void {
  }

  submitReview() {
    if (this.reviewForm.invalid) {
      this.appResponse.showResponse('not valid form', 'error', 5);
      return;
    }

    this.inProcess = true;

    this.patReviewService.addOrUpdateReview(this.reviewForm.value).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      this.appResponse.showResponse('submitted successfully.', 'success', 2);
    });
  }
}
