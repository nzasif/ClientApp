import { Component, OnInit } from '@angular/core';
import { LabService } from '../../services/lab.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { LabTestViewModel, LabTestReferModel } from '../../models/lab-tests-models';
import { PatLabTestFilterService } from '../../services/form-input-filters/pat-lab-test-filter.service';
import { PatReportService } from '../../services/pat-report.service';
import { DrPatTestResultsFormComponent } from './dr-pat-test-results-form/dr-pat-test-results-form.component';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { DrSignalRService } from '../../services/signal-r/dr-signal-r.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-pat-test-refer-form',
  templateUrl: './dr-pat-test-refer-form.component.html',
  styleUrls: ['./dr-pat-test-refer-form.component.scss']
})
export class DrPatTestReferFormComponent implements OnInit {

  inProcess = false;

  constructor(
    private labService: LabService,
    private drSignalR: DrSignalRService,
    private reportService: PatReportService,
    private labTestFormFilter: PatLabTestFilterService,
    private dialog: MatDialog,
    private appResponse: AppService
  ) { }

  patLabTests: LabTestViewModel[] = [];

  currentReportId: string = null;
  currentAppointId: string;

  filteredTestNames: Observable<string[]>;

  patReferTestForm = new FormGroup({
    labTestName: new FormControl('', {
      validators: [Validators.required]
    })
  });

  get labTestName() {
    return this.patReferTestForm.get('labTestName');
  }

  ngOnInit(): void {
    this.filteredTestNames = this.labTestFormFilter.filterLabTestNames(this.labTestName);

    this.reportService.currentReportChangeSubject.subscribe(r => {
      this.currentAppointId = r.appointId;
      this.currentReportId = r.reportId;

      this.resetForm();
      this.resetLabTests();
    });

    this.labService.labStatusChangeSubject.subscribe(lab => {
      // when update is sent by other then Staff(through signalR)
      if (!lab.isFromSignalR) {
        this.drSignalR.updateLabStaff(lab.patReportId, lab.labTestId, lab.isRemoved, lab.isRemovedAll);
      }

      this.resetLabTests();
    });
  }

  referLabTest() {
    if (this.currentReportId === null) {
      this.appResponse.showResponse('Please init report by clicking on one of the appointment', 'error', 5);
      return;
    }

    if (!this.patReferTestForm.valid) {
      this.appResponse.showResponse('Test name is required', 'error', 5);
      return;
    }

    const labTestRefer: LabTestReferModel = {
      labTestName: this.labTestName.value,
      patReportId: this.currentReportId
    };

    this.inProcess = true;

    this.labService.referPatLabTest(labTestRefer).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      // if referring test after done report
      this.reportService.reOpenReport(this.currentReportId).subscribe(res2 => {

        // this.resetLabTests(); => this is happen throught labStatusChangeSubject subscription
        this.resetForm();
        this.appResponse.showResponse('Referred successfully.', 'success', 5);
      });
    });

  }

  addTestResult(labTestId: string) {
    if (this.currentReportId === null) {
      this.appResponse.showResponse('Please init report first', 'error', 5);
      return;
    }

    const testResultDialgRef = this.dialog.open(
      DrPatTestResultsFormComponent,
      {
        data: {labTestId}
      });

    testResultDialgRef.afterClosed().subscribe(result => {
      if (result) {
        // this.resetLabTests(); => this is happen throught labStatusChangeSubject subscription
      }
    });
  }

  removeLabTest(labTestId: string) {
    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.labService.removePatLabTest(labTestId).subscribe(res => {
          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }

          // this.resetLabTests(); => this is happen throught labStatusChangeSubject subscription
        });
      }
    });
  }

  resetLabTests(isFromServer = false) {
    this.labService.getPatLabTests(this.currentReportId, isFromServer).subscribe(res => {
      if (res.error !== null) {
        if (res.status !== '404') {
          this.appResponse.showResponse(res.error.message, 'error', 3);
        }
        this.patLabTests = [];
        return;
      }

      this.patLabTests = res.result.patLabTests;
    });
  }

  private resetForm() {
    this.patReferTestForm.reset('', {
      onlySelf: false,
      emitEvent: false
    });
  }
}
