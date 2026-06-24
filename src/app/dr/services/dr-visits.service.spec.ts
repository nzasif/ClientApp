import { TestBed } from '@angular/core/testing';

import { DrVisitsService } from './dr-visits.service';

describe('DrVisitsService', () => {
  let service: DrVisitsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrVisitsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
