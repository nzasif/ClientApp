import { TestBed } from '@angular/core/testing';

import { DrSignalRService } from './dr-signal-r.service';

describe('DrSignalRService', () => {
  let service: DrSignalRService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrSignalRService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
