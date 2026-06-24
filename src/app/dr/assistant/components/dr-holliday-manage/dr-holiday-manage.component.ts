import { Component, OnInit } from '@angular/core';
import { DrHolidayManageService } from '../../services/dr-holiday-manage.service';
import { DrPracTimeService } from '../../services/dr-prac-time.service';
import { DrHolidayViewModel, DrHolidayCreateModel } from '../../models/clinic-detail-models';
import { FormGroup } from '@angular/forms';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-holiday-manage',
  templateUrl: './dr-holiday-manage.component.html',
  styleUrls: ['./dr-holiday-manage.component.scss']
})
export class DrHolidayManageComponent implements OnInit {

  constructor(
    private holidayService: DrHolidayManageService,
    private appResponse: AppService
  ) { }

  daysOfWeek = [
    'saturday',
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday'
  ];

  // for adding new one
  drHolidayModel: DrHolidayCreateModel = {
    drHolidayName: ' '
  };

  drHolidays: DrHolidayViewModel[] = null;
  msg: string;

  ngOnInit(): void {
    this.getDrHolidays();
  }

  addHoliday() {
    if (!this.daysOfWeek.includes(this.drHolidayModel.drHolidayName)) {
      this.appResponse.showResponse('not a valid day', 'error', 5);
      return;
    }

    this.holidayService.addHoliday(this.drHolidayModel).subscribe(res => {
      if (res.error !== null) {
        return;
      }

      this.msg = '';

      this.getDrHolidays();
      // reset drHoliday model
      this.drHolidayModel = {
        drHolidayName: ' '
      };
    });
  }

  deleteHoliday(drHolidayId: string) {
    if (drHolidayId === null) {
      this.appResponse.showResponse('nothing to delete', 'error', 5);
      return;
    }

    this.holidayService.removeHoliday(drHolidayId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.drHolidays = this.drHolidays.filter(h => h.drHolidayId !== drHolidayId);
    });
  }

  private getDrHolidays() {
    this.holidayService.getDrHolidays().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.drHolidays = res.result.drHolidays;
    });
  }
}
