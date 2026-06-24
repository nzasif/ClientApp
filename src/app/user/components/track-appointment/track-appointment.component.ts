import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { PatAppointmentService } from '../../services/pat-appointment.service';
import { ActivatedRoute } from '@angular/router';
import { PatCurrentAppointmentModel, TrackAppointmentModel } from '../../models/pat-appointment-models';
import { USignalRService } from '../../services/signal-r/u-signal-r.service';

@Component({
  selector: 'app-track-appointment',
  templateUrl: './track-appointment.component.html',
  styleUrls: ['./track-appointment.component.scss']
})
export class TrackAppointmentComponent implements OnInit {

  trackAppointmentModel: TrackAppointmentModel[] = [];
  myAppointId: string = null;

  msg = '';

  constructor(
    private patAppointService: PatAppointmentService,
    private uSignalR: USignalRService,
    private route: ActivatedRoute,
    private location: Location
  ) {
    uSignalR.connectToHub();
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      if (!p.has('appointId')) {
        return;
      }

      this.myAppointId = p.get('appointId');

      this.patAppointService.trachAppoint(this.myAppointId).subscribe(res => {
        if (res.error !== null) {
          this.msg = res.error.message;
          return;
        }

        this.trackAppointmentModel = res.result.trackAppointmentModel as TrackAppointmentModel[];
      });
    });

    this.uSignalR.appointStatusChangeSubject.subscribe(ap => {
      this.trackAppointmentModel.forEach(app => {
        if (app.appointId === ap.appointId) {
          app.status = ap.status;
          return;
        }
      });
    });
  }

  goBack() {
    this.location.back();
  }
}
