import { TestBed } from '@angular/core/testing';

import { PatMedHistoryService } from './pat-med-history.service';

describe('PatMedHistoryService', () => {
  let service: PatMedHistoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatMedHistoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
