import { Component, OnInit } from '@angular/core';
import { PatDrDetailViewModel, PatDrPracTimeViewModel } from 'src/app/home/models/dr-search-models';
import { DrSearchService } from 'src/app/home/services/dr-search.service';
import { ActivatedRoute } from '@angular/router';
import { AppointmentCreateModel } from '../../models/pat-appointment-models';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { PatAppointmentService } from '../../services/pat-appointment.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AppService } from 'src/app/shared/services/app.service';
import { userRoutes } from '../../constants';

@Component({
  selector: 'app-make-appointment',
  templateUrl: './make-appointment.component.html',
  styleUrls: ['./make-appointment.component.scss']
})
export class MakeAppointmentComponent implements OnInit {

  drDetail: PatDrDetailViewModel;
  drPracTimes: PatDrPracTimeViewModel[] = [];

  viewAppointmentsRoute = userRoutes.manageAppointmentRoute;

  inProcess = false;

  //#region appointCreateForm
  appointCreateForm = new FormGroup({
    drId: new FormControl('', {}),
    appointDate: new FormControl('', {
      validators: [Validators.required]
    }),
    drPracTimeName: new FormControl('', {
      validators: [Validators.required]
    }),
    drPracStartTime: new FormControl('', {}),
    drPractEndTime: new FormControl('', {}),
  });

  get drId() {
    return this.appointCreateForm.get('drId');
  }

  get appointDate() {
    return this.appointCreateForm.get('appointDate');
  }
  get drPracTimeName() {
    return this.appointCreateForm.get('drPracTimeName');
  }
  get drPracStartTime() {
    return this.appointCreateForm.get('drPracStartTime');
  }
  get drPractEndTime() {
    return this.appointCreateForm.get('drPractEndTime');
  }
//#endregion

  constructor(
    private drSearchService: DrSearchService,
    private dataTimeService: DateTimeService,
    private appointmentService: PatAppointmentService,
    private appResponse: AppService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    // const dr = sessionStorage.getItem('drDetail');
    // if (dr !== null) {
    //   this.drDetail = JSON.parse(dr);
    //   this.drPracTimes = this.drDetail.drPracTimes;
    //   return;
    // }

    // if session storage not containing dr,
    // we also have his id
    this.route.paramMap.subscribe(p => {
      if (p.has('drId')) {
        this.drSearchService.getDrDetail(p.get('drId')).subscribe(res => {
          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }

          this.drDetail = res.result.drDetail;
          this.drPracTimes = this.drDetail.drPracTimes;
          this.drId.setValue(this.drDetail.drId);
        });
      }
    });
  }

  selectionChange() {
    const ptName = this.drPracTimeName.value;

    const pt = this.drPracTimes.find(t => t.drPracTimeName === ptName);
    this.drPracStartTime.setValue(pt.drPracStartTime);
    this.drPractEndTime.setValue(pt.drPracEndTime);
  }

  makeAppointment() {
    if (!this.appointCreateForm.valid) {
      this.appResponse.showResponse('date are practice time is not correct', 'error', 5);
      return;
    }

    this.inProcess = true;

    const pracTime = this.drPracTimeName.value;

    this.appointmentService.createAppointment(this.appointCreateForm.value).subscribe(res => {
      this.inProcess = false;
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        // cause error(when resubmitting) thats why i do this
        this.drPracTimeName.setValue(pracTime);
        return;
      }

      this.appointDate.reset();
      this.drPracTimeName.reset();
      this.drPracStartTime.reset();
      this.drPractEndTime.reset();

      this.appResponse.showResponse('Created successfully.', 'success', 3);
    });
  }
}
