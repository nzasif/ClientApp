import { TestBed } from '@angular/core/testing';

import { PatAppointmentService } from './pat-appointment.service';

describe('PatAppointmentService', () => {
  let service: PatAppointmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatAppointmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
