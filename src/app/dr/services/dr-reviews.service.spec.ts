import { TestBed } from '@angular/core/testing';

import { DrReviewsService } from './dr-reviews.service';

describe('DrReviewsService', () => {
  let service: DrReviewsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrReviewsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
