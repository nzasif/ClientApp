import { TestBed } from '@angular/core/testing';

import { PatManageReportsService } from './pat-manage-reports.service';

describe('PatManageReportsService', () => {
  let service: PatManageReportsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatManageReportsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
