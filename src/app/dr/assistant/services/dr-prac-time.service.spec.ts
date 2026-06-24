import { TestBed } from '@angular/core/testing';

import { DrPracTimeService } from './dr-prac-time.service';

describe('DrPracTimeService', () => {
  let service: DrPracTimeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrPracTimeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
