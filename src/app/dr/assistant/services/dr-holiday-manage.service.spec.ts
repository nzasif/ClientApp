import { TestBed } from '@angular/core/testing';

import { DrHolidayManageService } from './dr-holiday-manage.service';

describe('DrHolidayManageService', () => {
  let service: DrHolidayManageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrHolidayManageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
