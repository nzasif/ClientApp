import { TestBed } from '@angular/core/testing';

import { DrDetailService } from './dr-detail.service';

describe('DrDetailService', () => {
  let service: DrDetailService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrDetailService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
