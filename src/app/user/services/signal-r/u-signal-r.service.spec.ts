import { TestBed } from '@angular/core/testing';

import { USignalRService } from './u-signal-r.service';

describe('USignalRService', () => {
  let service: USignalRService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(USignalRService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
