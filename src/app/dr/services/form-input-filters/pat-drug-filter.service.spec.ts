import { TestBed } from '@angular/core/testing';

import { PatDrugFilterService } from './pat-drug-filter.service';

describe('PatDrugFilterService', () => {
  let service: PatDrugFilterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatDrugFilterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
