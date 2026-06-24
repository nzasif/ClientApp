import { TestBed } from '@angular/core/testing';

import { PatXrayFilterService } from './pat-xray-filter.service';

describe('PatXrayFilterService', () => {
  let service: PatXrayFilterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatXrayFilterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
