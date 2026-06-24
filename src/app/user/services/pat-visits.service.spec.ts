import { TestBed } from '@angular/core/testing';

import { PatVisitsService } from './pat-visits.service';

describe('PatVisitsService', () => {
  let service: PatVisitsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatVisitsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
