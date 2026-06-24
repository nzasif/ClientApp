import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { AppointmentService } from '../../services/appointment.service';
import { DrPracTimeService } from '../../services/dr-prac-time.service';
import { AppointmentViewModel, AppointStatus } from '../../models/appointments-models';
import { DrPracTimeViewModel } from '../../models/clinic-detail-models';
import { AssistantSignalRService } from '../../services/signal-r/assistant-signal-r.service';
import { assistantRoutes } from '../../constants';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.scss']
})
export class AppointmentListComponent implements OnInit {

  inProcess = false;

  constructor(
    private appointService: AppointmentService,
    private assistntSignalr: AssistantSignalRService,
    private drPracTimeService: DrPracTimeService,
    private appResponse: AppService
  ) {
    assistntSignalr.connectToHub();
  }

  appointments: AppointmentViewModel[];
  appointmentsCopy: AppointmentViewModel[];

  drPracTimes: DrPracTimeViewModel[];

  appointDetailRoute = assistantRoutes.viewAppointDetail;

  drPracTimeName: string = null;
  date: Date = null;

  ngOnInit(): void {
    this.drPracTimeService.getDrPracTimes().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.drPracTimes = res.result.drPracTimes;
    });

    this.drPracTimeName = sessionStorage.getItem('appointTime');
    this.date = new Date(sessionStorage.getItem('appointDate'));

    this.searchAppintments();

    this.appointService.appointmentStatusChangeSubject.subscribe(ap => {
      this.appointmentsCopy.forEach(appoint => {
        if (appoint.appointId === ap.appointId) {
          appoint.appointStatus = ap.appointStatus;
          return;
        }
      });

      this.appointments = this.appointmentsCopy;
    });
  }

  filterAppointments(patName: string) {
    if (patName !== null || patName !== '') {
      patName = patName.toLocaleLowerCase();
      this.appointments = this.appointmentsCopy.filter(
        aps => aps.patName.toLocaleLowerCase().includes(patName));
      return;
    }

    if (this.appointmentsCopy !== null || this.appointmentsCopy !== undefined) {
      this.appointments = this.appointmentsCopy;
    }
  }

  // using Form Controls
  searchAppintments() {
    if (this.drPracTimeName !== null && this.date !== null) {

      sessionStorage.setItem('appointTime', this.drPracTimeName);
      sessionStorage.setItem('appointDate', this.date.toDateString());

      const d = this.date.getDate();
      const m = this.date.getMonth() + 1;
      const y = this.date.getFullYear();

      this.inProcess = true;
      // do other validations then search....
      this.appointService.searchAppointments(d, m, y, this.drPracTimeName).subscribe(res => {
        this.inProcess = false;

        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 5);
          return;
        }

        this.appointments = res.result.appointments;
        this.appointmentsCopy = this.appointments;
      });
    }
  }
}
