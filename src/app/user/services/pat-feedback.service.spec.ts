import { TestBed } from '@angular/core/testing';

import { PatFeedbackService } from './pat-feedback.service';

describe('PatFeedbackService', () => {
  let service: PatFeedbackService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatFeedbackService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
