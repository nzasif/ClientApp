import { TestBed } from '@angular/core/testing';

import { FeedbackSignalRService } from './feedback-signal-r.service';

describe('FeedbackSignalRService', () => {
  let service: FeedbackSignalRService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FeedbackSignalRService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
