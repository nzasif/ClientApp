import { Component, OnInit } from '@angular/core';
import { drRoutes } from '../../constants';
import { DrTotalAppointsViewModel } from '../../assistant/models/appointments-models';
import { AppointmentService } from '../../assistant/services/appointment.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-dr-default',
  templateUrl: './dr-default.component.html',
  styleUrls: ['./dr-default.component.scss']
})
export class DrDefaultComponent implements OnInit {

  todayTotalAppoints: DrTotalAppointsViewModel[] = null;

  loaded = false;

  constructor(
    private appointService: AppointmentService,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.appointService.getTotalAppointmentsOverView().subscribe(res => {
      if (res.error !== null) {
        return;
      }

      this.todayTotalAppoints = res.result.todayTotalAppoints;
    });
  }
}
