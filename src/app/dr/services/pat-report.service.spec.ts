import { TestBed } from '@angular/core/testing';

import { PatReportService } from './pat-report.service';

describe('PatReportService', () => {
  let service: PatReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
