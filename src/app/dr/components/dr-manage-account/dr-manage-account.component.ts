import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { DrDetailViewModel, DrDetailUpdateModel } from '../../models/dr-detail-models';
import { DrDetailService } from '../../services/dr-info/dr-detail.service';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { ImageSelectorComponent } from 'src/app/shared/dialogs/image-selector/image-selector.component';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-manage-account',
  templateUrl: './dr-manage-account.component.html',
  styleUrls: ['./dr-manage-account.component.scss']
})
export class DrManageAccountComponent implements OnInit {

  constructor(
    private drDetailService: DrDetailService,
    private fb: FormBuilder,
    private matDialog: MatDialog,
    private appResponse: AppService
  ) { }

  drDetailView: DrDetailViewModel;
  drDetailUpdateModel: DrDetailUpdateModel;

  isEdit = false;

  inProcess = false;

  ngOnInit(): void {
    this.initDrDetailModels();
  }

  private initDrDetailModels() {
    this.drDetailService.getDrDetails().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.drDetailView = res.result.drDetail as DrDetailViewModel;

      this.drDetailUpdateModel = {
        drDescription: this.drDetailView.drDescription,
        drAvgCheckTime: Number(this.drDetailView.drAvgCheckTime),
        drExperience: this.drDetailView.drExperience,
        drFee: Number(this.drDetailView.drFee),
        drQualification: this.drDetailView.drQualification,
        drSpecialty: this.drDetailView.drSpecialty,
        isVisible: this.drDetailView.isVisible
      };
    });
  }

  updateDrDetails() {
    if (this.drDetailUpdateModel.drFee < 0) {
      this.appResponse.showResponse('Fee must be a non-fraction number', 'error', 4);
      return;
    }

    const time = this.drDetailUpdateModel.drAvgCheckTime;

    if ( time <= 5 || time > 30) {
      this.appResponse.showResponse('Check time must be between 5-30', 'error', 4);
      return;
    }

    this.inProcess = true;

    this.drDetailService.updateDrDetail(this.drDetailUpdateModel).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      // now update view with update model
      this.drDetailView.drAvgCheckTime = this.drDetailUpdateModel.drAvgCheckTime;
      this.drDetailView.drDescription = this.drDetailUpdateModel.drDescription;
      this.drDetailView.drExperience = this.drDetailUpdateModel.drExperience;
      this.drDetailView.drFee = this.drDetailUpdateModel.drFee;
      this.drDetailView.drQualification = this.drDetailUpdateModel.drQualification;
      this.drDetailView.drSpecialty = this.drDetailUpdateModel.drSpecialty;
      this.drDetailView.isVisible = this.drDetailUpdateModel.isVisible;
      ////
      this.drDetailView.updateDate = res.result.updateDate;

      //
      this.appResponse.showResponse('Updated successfully', 'success', 3);
      this.isEdit = false;
    });
  }

  // chages to binded inputs also make changes to updateModel,
  // if changes made to UpdateModel and then update is canceled,
  // now if again edit is clicked the inputs will have different values
  // from the origional values(the detailViewModel values)
  // so we are reseting it on cancel update
  resetDrDetailUpdateModel() {
    this.isEdit = false;

    this.drDetailUpdateModel = {
      drDescription: this.drDetailView.drDescription,
      drAvgCheckTime: this.drDetailView.drAvgCheckTime,
      drExperience: this.drDetailView.drExperience,
      drFee: this.drDetailView.drFee,
      drQualification: this.drDetailView.drQualification,
      drSpecialty: this.drDetailView.drSpecialty,
      isVisible: this.drDetailView.isVisible
    };
  }
}

