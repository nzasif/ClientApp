import { TestBed } from '@angular/core/testing';

import { DrDetailStoreService } from './dr-detail-store.service';

describe('DrDetailStoreService', () => {
  let service: DrDetailStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrDetailStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
