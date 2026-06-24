import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackAppointmentComponent } from './track-appointment.component';

describe('TrackAppointmentComponent', () => {
  let component: TrackAppointmentComponent;
  let fixture: ComponentFixture<TrackAppointmentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TrackAppointmentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TrackAppointmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
