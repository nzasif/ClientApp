import { Component, OnInit } from '@angular/core';
import { PatAppointmentDetailViewModel } from '../../models/pat-appointment-models';
import { PatAppointmentService } from '../../services/pat-appointment.service';
import { MatDialog } from '@angular/material/dialog';
import { userRoutes } from '../../constants';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { AppService } from 'src/app/shared/services/app.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-manage-appointments',
  templateUrl: './manage-appointments.component.html',
  styleUrls: ['./manage-appointments.component.scss']
})
export class ManageAppointmentsComponent implements OnInit {

  allAppoints: PatAppointmentDetailViewModel[] = [];

  trackAppointRoute = userRoutes.trackAppointmentRoute;

  constructor(
    private patAppointService: PatAppointmentService,
    private dialog: MatDialog,
    private appResponse: AppService,
    private ngxSpinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.ngxSpinner.show('progress');
    this.patAppointService.getAllAppointments().subscribe(res => {
      this.ngxSpinner.hide('progress');
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.allAppoints = res.result.patAppoints;
      this.allAppoints = this.allAppoints.reverse();
    });
  }

  cancelAppoint(id) {
    if (id === null) {
      return;
    }

    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(result => {
      if (result) {
        this.patAppointService.cancelAppoint(id).subscribe(res => {
          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }

          this.allAppoints = this.allAppoints.filter(ap => ap.appointId !== id);
        });
      }
    });
  }
}
