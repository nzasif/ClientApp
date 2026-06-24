import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { XrayReferModel, XrayViewModel } from '../../models/xray-models';
import { PatXrayFilterService } from '../../services/form-input-filters/pat-xray-filter.service';
import { XrayService } from '../../services/xray.service';
import { PatReportService } from '../../services/pat-report.service';
import { DrPatXrayResultsFormComponent } from './dr-pat-xray-results-form/dr-pat-xray-results-form.component';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { DrSignalRService } from '../../services/signal-r/dr-signal-r.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-pat-xray-refer-form',
  templateUrl: './dr-pat-xray-refer-form.component.html',
  styleUrls: ['./dr-pat-xray-refer-form.component.scss']
})
export class DrPatXrayReferFormComponent implements OnInit {

  inProcess = false;

  constructor(
    private xrayService: XrayService,
    private drSignalR: DrSignalRService,
    private reportService: PatReportService,
    private xrayFormFilter: PatXrayFilterService,
    private dialog: MatDialog,
    private appResponse: AppService
  ) { }

  currentReportId: string = null;
  currentAppointId: string;

  patXrays: XrayViewModel[] = [];

  filteredXrayNames: Observable<string[]>;
  filteredXrayTypes: Observable<string[]>;

  patReferXrayForm = new FormGroup({
    xrayName: new FormControl('', {
      validators: [Validators.required]
    }),
    xrayType: new FormControl('', {
      validators: [Validators.required]
    })
  });

  get xrayName() {
    return this.patReferXrayForm.get('xrayName');
  }

  get xrayType() {
    return this.patReferXrayForm.get('xrayType');
  }
//#endregion

  ngOnInit(): void {
    this.filteredXrayNames = this.xrayFormFilter.filterXrayNames(this.xrayName);
    this.filteredXrayTypes = this.xrayFormFilter.filterXrayTypes(this.xrayType);

    this.reportService.currentReportChangeSubject.subscribe(r => {
      this.currentAppointId = r.appointId;
      this.currentReportId = r.reportId;

      this.resetForm();
      this.resetPatXrays();
    });

    this.xrayService.xrayStatusChangeSubject.subscribe(x => {
      if (!x.isFromSignalR) {
        this.drSignalR.updateXrayStaff(x.patReportId, x.xrayId, x.isRemoved, x.isRemovedAll);
      }
      this.resetPatXrays();
    });
  }

  referXray() {
    if (this.currentReportId === null) {
      this.appResponse.showResponse('Please init report first.', 'error', 5);
      return;
    }

    if (this.patReferXrayForm.invalid) {
      this.appResponse.showResponse('xray name and type is required.', 'error', 5);
      return;
    }

    const xrayRefer: XrayReferModel = {
      xrayName: this.xrayName.value,
      xrayType: this.xrayType.value,
      patReportId: this.currentReportId
    };

    this.inProcess = true;

    this.xrayService.referPatXray(xrayRefer).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.resetForm();
      this.appResponse.showResponse('Xray referred successfully.', 'success', 5);

      this.reportService.reOpenReport(this.currentReportId).subscribe(res2 => {
        if (res2.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 5);
          return;
        }
      });
    });
  }

  addXrayResult(xrayId: string) {
    this.dialog.open(
      DrPatXrayResultsFormComponent,
      {
        data: {xrayId}
      }).afterClosed().subscribe(result => {

      if (result) {
        this.resetForm();
        this.appResponse.showResponse('Xray submitted successfully.', 'success', 2);
      }
    });
  }

  removeXray(xrayId: string) {

    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.xrayService.removePatXray(xrayId).subscribe(res => {
          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }
        });
      }
    });
  }

  resetPatXrays(isFromServer = false) {
    this.xrayService.getPatXrays(this.currentReportId, isFromServer).subscribe(res => {
      if (res.error !== null) {
        if (res.status === '404') {
          this.patXrays = [];
          return;
        }
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.patXrays = res.result.patXrays;
    });
  }

  resetForm() {
    this.patReferXrayForm.reset('', {
      onlySelf: false,
      emitEvent: false
    });
  }
}
