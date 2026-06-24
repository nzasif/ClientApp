import { TestBed } from '@angular/core/testing';

import { DrStaffStoreService } from './dr-staff-store.service';

describe('DrStaffStoreService', () => {
  let service: DrStaffStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrStaffStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
