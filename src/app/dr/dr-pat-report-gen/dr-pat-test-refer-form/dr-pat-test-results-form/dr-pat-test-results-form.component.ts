import { Component, OnInit, Inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PatLabTestFilterService } from 'src/app/dr/services/form-input-filters/pat-lab-test-filter.service';
import { LabService } from 'src/app/dr/services/lab.service';
import { LabTestViewModel } from 'src/app/dr/models/lab-tests-models';
import { LabTestSubmitModel } from 'src/app/dr/lab-staff/models/lab-staff-models';
@Component({
  selector: 'app-dr-pat-test-results-form',
  templateUrl: './dr-pat-test-results-form.component.html',
  styleUrls: ['./dr-pat-test-results-form.component.scss']
})

export class DrPatTestResultsFormComponent implements OnInit {

  inProcess = false;

  constructor(
    private labTestFormFilter: PatLabTestFilterService,
    private labService: LabService,

    private dialogRef: MatDialogRef<DrPatTestResultsFormComponent>,
    @Inject(MAT_DIALOG_DATA) private data: any
  ) {}

  // to grab info about the test which has to be updated
  labTestView: LabTestViewModel;
  // submit model
  testSubmitModel: LabTestSubmitModel;

  msg: string;

  filteredTestResults: Observable<string[]>;

  ngOnInit(): void {
    this.labService.getPatLabTest(this.data.labTestId).then(test => {
      this.labTestView = test;
      //
      this.testSubmitModel = {
        labTestId: test.labTestId,
        labTestResult: test.labTestResult,
        patReportId: test.patReportId,
        labTestFee: test.labTestFee,
        attachmentFile: undefined,
      };
    });
  }

  submitLabTest() {
    // do validation here
    if (this.testSubmitModel.labTestResult !== null) {
      this.inProcess = true;

      this.labService.submitPatLabTest(this.testSubmitModel).subscribe(res => {
        this.inProcess = false;

        if (res.error !== null) {
          this.msg = res.error.message;
          return;
        }
        this.dialogRef.close(true);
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
    this.dialogRef.close(false);
  }
}
