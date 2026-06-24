import { TestBed } from '@angular/core/testing';

import { DrProgressService } from './dr-progress.service';

describe('DrProgressService', () => {
  let service: DrProgressService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrProgressService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
