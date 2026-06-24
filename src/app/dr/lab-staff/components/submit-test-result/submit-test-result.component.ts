import { Component, OnInit, Input, Output, EventEmitter, Inject } from '@angular/core';
import { LabTestSubmitModel, ReferredLabTestViewModel } from '../../models/lab-staff-models';
import { LabStaffService } from '../../services/lab-staff.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LabSignalRService } from '../../services/lab-signal-r.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-submit-test-result',
  templateUrl: './submit-test-result.component.html',
  styleUrls: ['./submit-test-result.component.scss']
})
export class SubmitTestResultComponent implements OnInit {

  testSubmitModel: LabTestSubmitModel = {
    labTestId: '',
    patReportId: '',
    labTestResult: '',
    labTestFee: 0,
    attachmentFile: null
  };

  testName = null;

  msg;

  constructor(
    private labStaffService: LabStaffService,
    private labSignalrService: LabSignalRService,
    private appResponse: AppService,
    private dialogRef: MatDialogRef<SubmitTestResultComponent>,
    @Inject(MAT_DIALOG_DATA) private data: any
  ) { }

  ngOnInit(): void {
    this.labStaffService.getReferredLabTest(this.data.labTestId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      const t = res.result.labTest as ReferredLabTestViewModel;
      this.testName = t.labTestName;

      this.testSubmitModel.labTestId = t.labTestId;
      this.testSubmitModel.patReportId = t.patReportId;
      this.testSubmitModel.labTestResult = t.labTestResult;
      this.testSubmitModel.labTestFee = t.labTestFee;
    });
  }

  submitLabTest() {
    // do validation here
    if (this.testSubmitModel.labTestResult !== null) {
        this.labStaffService.submitLabTestResult(this.testSubmitModel).subscribe(res => {
        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 5);
          return;
        }

        // update Dr
        this.labSignalrService.updateDrLab(this.testSubmitModel.labTestId);

        this.dialogRef.close({
          labTestResult: this.testSubmitModel.labTestResult,
          labTestFee: this.testSubmitModel.labTestFee,
          labTestSubmitDateTime: res.result.submitDate,
          attachmentUri: res.result.attachmentUri,
        });
      });
    }
  }

  handleAttachmentFile(files: FileList) {
    if (files.length > 0) {
      // here checks can also be performed like file size, type etc.
      this.testSubmitModel.attachmentFile = files.item(0);
    }
  }

  cancel() {
    this.dialogRef.close(null);
  }
}
