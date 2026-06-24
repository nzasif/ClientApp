import { TestBed } from '@angular/core/testing';

import { PatLabTestFilterService } from './pat-lab-test-filter.service';

describe('PatLabTestFilterService', () => {
  let service: PatLabTestFilterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatLabTestFilterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
