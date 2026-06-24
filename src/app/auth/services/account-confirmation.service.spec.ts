import { TestBed } from '@angular/core/testing';

import { AccountConfirmationService } from './account-confirmation.service';

describe('AccountConfirmationService', () => {
  let service: AccountConfirmationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccountConfirmationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
