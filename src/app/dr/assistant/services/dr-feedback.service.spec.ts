import { TestBed } from '@angular/core/testing';

import { DrFeedbackService } from './dr-feedback.service';

describe('DrFeedbackService', () => {
  let service: DrFeedbackService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrFeedbackService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
