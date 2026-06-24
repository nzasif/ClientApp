import { Component, OnInit, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { AppointmentService } from '../../../services/appointment.service';
import { AppointmentViewModel, AppointStatus } from '../../../models/appointments-models';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-appointment-detail',
  templateUrl: './appointment-detail.component.html',
  styleUrls: ['./appointment-detail.component.scss']
})
export class AppointmentDetailComponent implements OnInit {

  constructor(
    private appointmentService: AppointmentService,
    private location: Location,
    private route: ActivatedRoute,
    private appResponse: AppService
  ) { }

  appointment: AppointmentViewModel = null;

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      if (p.has('appointId')) {
        this.getAppointment(p.get('appointId'));
        return;
      }

      this.appResponse.showResponse('could get appointment detail for id: ' + p.get('appointId'), 'error', 5);
    });
  }

  private getAppointment(appointId: string) {
    if (appointId === null) {
      this.appResponse.showResponse('Id is null', 'error', 5);
      return;
    }

    this.appointmentService.getAppointment(appointId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.appointment = res.result.appointDetail;
    });
  }

  rejectAppointment() {
    this.appointmentService.rejectAppointment(this.appointment.appointId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.appointment.isRejected = true;
    });
  }

  unRejectAppointment() {
    this.appointmentService.unRejectAppointment(this.appointment.appointId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.appointment.isRejected = false;
      this.appointment.appointStatus = AppointStatus.pending;
    });
  }

  goBack() {
    this.location.back();
  }
}
