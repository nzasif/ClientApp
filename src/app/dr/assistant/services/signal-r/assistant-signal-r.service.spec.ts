import { TestBed } from '@angular/core/testing';

import { AssistantSignalRService } from './assistant-signal-r.service';

describe('AssistantSignalRService', () => {
  let service: AssistantSignalRService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssistantSignalRService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
