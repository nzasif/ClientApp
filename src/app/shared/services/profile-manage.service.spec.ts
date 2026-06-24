import { TestBed } from '@angular/core/testing';

import { ProfileManageService } from './profile-manage.service';

describe('ProfileManageService', () => {
  let service: ProfileManageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProfileManageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
