import { TestBed } from '@angular/core/testing';

import { XraySignalRService } from './xray-signal-r.service';

describe('XraySignalRService', () => {
  let service: XraySignalRService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(XraySignalRService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
