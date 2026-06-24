import { Component, OnInit } from '@angular/core';
import { DrPracTimeViewModel } from '../../models/clinic-detail-models';
import { DrPracTimeService } from '../../services/dr-prac-time.service';
import { FormGroup, FormControl } from '@angular/forms';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-prac-time-manage',
  templateUrl: './prac-time-manage.component.html',
  styleUrls: ['./prac-time-manage.component.scss']
})
export class PracTimeManageComponent implements OnInit {

  drPracTimeNames = [
    'first',
    'second',
    'third',
    'fourth'
  ];

  //#region drPracTimeCreateForm
  drPracTimeCreateForm = new FormGroup({
    drPracTimeName: new FormControl('', {}),
    drPracStartTime: new FormControl('', {}),
    drPracEndTime: new FormControl('', {}),
    drMaxAppointments: new FormControl('', {}),
  });

  get drPracTimeName() {
  return this.drPracTimeCreateForm.get('drPracTimeName');
  }
  get drPracStartTime() {
  return this.drPracTimeCreateForm.get('drPracStartTime');
  }
  get drPracEndTime() {
  return this.drPracTimeCreateForm.get('drPracEndTime');
  }
  get drMaxAppointments() {
  return this.drPracTimeCreateForm.get('drMaxAppointments');
  }
  //#endregion

  drPracTimes: DrPracTimeViewModel[] = null;
  msg: string;

  constructor(
    private drPracTimeService: DrPracTimeService,
    private appResponse: AppService
  ) { }

  ngOnInit(): void {
    this.getAllPracTimes();
  }

  addPracTime() {
    if (!this.drPracTimeCreateForm.valid) {
      this.appResponse.showResponse('Data is not valid', 'error', 5);
      return;
    }

    this.drPracTimeService.addDrPracTime(this.drPracTimeCreateForm.value).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.drPracTimeCreateForm.reset();
      this.getAllPracTimes();
    });
  }

  deletePracTime(drPracTimeName: string) {
    if (drPracTimeName === null) {
      this.appResponse.showResponse('nothing to delete', 'error', 5);
      return;
    }

    this.drPracTimeService.removePracTime(drPracTimeName).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.drPracTimes = this.drPracTimes.filter(h => h.drPracTimeName !== drPracTimeName);
    });
  }

  private getAllPracTimes() {
    this.drPracTimeService.getDrPracTimes().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.drPracTimes = res.result.drPracTimes;
    });
  }
}
