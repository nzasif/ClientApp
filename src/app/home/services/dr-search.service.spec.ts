import { TestBed } from '@angular/core/testing';

import { DrSearchService } from './dr-search.service';

describe('DrSearchService', () => {
  let service: DrSearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrSearchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
