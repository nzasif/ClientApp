import { TestBed } from '@angular/core/testing';

import { StaffManageService } from './staff-manage.service';

describe('StaffManageService', () => {
  let service: StaffManageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffManageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
