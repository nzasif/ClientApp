import { Component, OnInit, Input, Output, EventEmitter, Inject } from '@angular/core';
import { XraySubmitModel, ReferredXrayViewModel } from '../../models/xray-staff-models';
import { XrayStaffService } from '../../services/xray-staff.service';
import { XraySignalRService } from '../../services/xray-signal-r.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-submit-xray-result',
  templateUrl: './submit-xray-result.component.html',
  styleUrls: ['./submit-xray-result.component.scss']
})
export class SubmitXrayResultComponent implements OnInit {

  xraySubmitModel: XraySubmitModel = {
    xrayId: '',
    patReportId: '',
    xrayResult: '',
    xrayFee: 0,
    attachmentFile: null
  };

  xrayName = null;

  msg;

  constructor(
    private xrayStaffService: XrayStaffService,
    private labSignalrService: XraySignalRService,
    private dialogRef: MatDialogRef<SubmitXrayResultComponent>,
    @Inject(MAT_DIALOG_DATA) private data: any
  ) { }

  ngOnInit(): void {
    this.xrayStaffService.getReferredXray(this.data.xrayId).subscribe(res => {
      if (res.error !== null) {
        this.msg = res.error.message;
        return;
      }

      const x = res.result.patXray as ReferredXrayViewModel;
      this.xrayName = x.xrayName;

      this.xraySubmitModel.xrayId = x.xrayId;
      this.xraySubmitModel.patReportId = x.patReportId;
      this.xraySubmitModel.xrayResult = x.xrayResult;
      this.xraySubmitModel.xrayFee = x.xrayFee;
    });
  }

  submitXray() {
    // do validation here
    if (this.xraySubmitModel.xrayResult !== null) {
        this.xrayStaffService.submitXrayResult(this.xraySubmitModel).subscribe(res => {
        if (res.error !== null) {
          this.msg = res.error.message;
          return;
        }

        // update Dr
        this.labSignalrService.updateDrLab(this.xraySubmitModel.xrayId);

        this.dialogRef.close({
          xrayResult: this.xraySubmitModel.xrayResult,
          xrayFee: this.xraySubmitModel.xrayFee,
          xraySubmitDateTime: res.result.submitDate,
          attachmentUri: res.result.attachmentUri,
        });
      });
    }
  }

  handleAttachmentFile(files: FileList) {
    if (files.length > 0) {
      // here checks can also be performed like file size, type etc.
      this.xraySubmitModel.attachmentFile = files.item(0);
    }
  }

  cancel() {
    this.dialogRef.close(null);
  }
}
