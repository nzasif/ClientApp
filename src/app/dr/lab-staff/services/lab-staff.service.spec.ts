import { TestBed } from '@angular/core/testing';

import { LabStaffService } from './lab-staff-services.service';

describe('LabStaffService', () => {
  let service: LabStaffService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LabStaffService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
