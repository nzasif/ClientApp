import { Component, OnInit } from '@angular/core';
import { ReferredLabTestViewModel } from '../../models/lab-staff-models';
import { LabStaffService } from '../../services/lab-staff.service';
import { LabSignalRService } from '../../services/lab-signal-r.service';
import { MatDialog } from '@angular/material/dialog';
import { SubmitTestResultComponent } from '../submit-test-result/submit-test-result.component';
import { DrPracTimeService } from 'src/app/dr/all-staff/services/dr-prac-time.service';
import { DrPracTimeViewModel } from 'src/app/dr/all-staff/models/dr-prac-time-models';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-manage-lab-tests',
  templateUrl: './manage-lab-tests.component.html',
  styleUrls: ['./manage-lab-tests.component.scss']
})
export class ManageLabTestsComponent implements OnInit {

  submittedlabTests: ReferredLabTestViewModel[] = [];
  pendinglabTests: ReferredLabTestViewModel[] = [];

  submittedlabTestsCopy: ReferredLabTestViewModel[] = [];
  pendinglabTestsCopy: ReferredLabTestViewModel[] = [];

  drAllPracTimes: DrPracTimeViewModel[] = [];
  // for searching
  date: Date = new Date();
  drPracTimeName: string = null;

  msg: string;

  constructor(
    private labStaffService: LabStaffService,
    private signalrService: LabSignalRService,
    private drPracTimeService: DrPracTimeService,
    private appResponse: AppService,
    private dialog: MatDialog
  ) {
    signalrService.connectToHub();

    drPracTimeService.getDrPracTimes().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.drAllPracTimes = res.result.drPracTimes;
    });
   }

  ngOnInit(): void {
    this.getAllLabTests();

    this.labStaffService.labStaffUpdateSubject.subscribe(model => {
      if (model.isRemoved) {
        this.removeLabTest(model.labTestId);
        return;
      }

      if (model.isRemovedAll) {
        this.removeAllLabTests(model.reportId);
        return;
      }

      // otherwise it is an add
      this.getLabTest(model.labTestId);
    });
  }

  submitLabTestFromPending(id) {
    this.dialog.open(SubmitTestResultComponent,
      {data: {labTestId: id}
    }).afterClosed().subscribe(result => {
      if (result !== null && result !== undefined) {
        const test = this.pendinglabTestsCopy.find(t => t.labTestId === id);

        test.labTestResult = result.labTestResult;
        test.labTestSubmitDateTime = result.labTestSubmitDateTime;
        test.labTestFee = result.labTestFee;
        test.attachmentUri = result.attachmentUri;

        // now add to submitted and remove from pending
        this.pendinglabTestsCopy = this.pendinglabTestsCopy.filter(t => t.labTestId !== test.labTestId);

        this.submittedlabTestsCopy.push(test);
        this.submittedlabTests = this.submittedlabTestsCopy;
      }
    });
  }

  submitLabTestFromSubmitted(id) {
    this.dialog.open(SubmitTestResultComponent,
      {
        data: {labTestId: id}
      }).afterClosed().subscribe(result => {
      if (result !== null && result !== undefined) {

        this.submittedlabTestsCopy.forEach(t => {
          if (t.labTestId === id) {
            t.labTestResult = result.labTestResult;
            t.labTestSubmitDateTime = result.labTestSubmitDateTime;
            t.attachmentUri = result.attachmentUri;
            t.labTestFee = result.labTestFee;
            return;
          }
        });

        this.submittedlabTests = this.submittedlabTestsCopy;
      }
    });
  }

  getAllLabTests() {
    if (this.date === null || this.drPracTimeName === null) {
      return;
    }

    const d = this.date.getDate();
    const m = this.date.getMonth() + 1; // as month 0-11
    const y = this.date.getFullYear();

    this.labStaffService.getTodayReferredLabTests(
      d, m, y, this.drPracTimeName
    ).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      const labTests = res.result.allReferredLabTests as ReferredLabTestViewModel[];

      this.pendinglabTests = labTests.filter(t => t.labTestResult === 'pending');
      this.submittedlabTests = labTests.filter(t => t.labTestResult !== 'pending');

      this.pendinglabTestsCopy = this.pendinglabTests;
      this.submittedlabTestsCopy = this.submittedlabTests;
    });
  }

  // filteration
  filterPendingLabTests(v: string) {
    if (v === null) {
      this.pendinglabTests = this.pendinglabTestsCopy;
      return;
    }

    this.pendinglabTests = this.pendinglabTestsCopy.filter(t =>
      t.patName.toLowerCase().includes(v.toLowerCase()));
  }

  filterSubmittedLabTests(v: string) {
    if (v === null) {
      this.submittedlabTests = this.submittedlabTestsCopy;
      return;
    }

    this.submittedlabTests = this.submittedlabTestsCopy.filter(t =>
      t.patName.toLowerCase().includes(v.toLowerCase()));
  }

  private getLabTest(labTestId: string) {
    this.labStaffService.getReferredLabTest(labTestId).subscribe(res => {

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      const labTest = res.result.labTest as ReferredLabTestViewModel;

      if (labTest.labTestResult === 'pending') {
        // filter first
        this.pendinglabTestsCopy = this.pendinglabTestsCopy.filter(l => l.labTestId !== labTest.labTestId);
        this.pendinglabTestsCopy.push(labTest);
        this.pendinglabTests = this.pendinglabTestsCopy;

        return;
      }

      this.submittedlabTestsCopy = this.submittedlabTestsCopy.filter(l => l.labTestId !== labTest.labTestId);

      this.submittedlabTestsCopy.push(labTest);
      this.submittedlabTests = this.submittedlabTestsCopy;
    });
  }

  private removeLabTest(labTestId) {
    if (this.pendinglabTestsCopy.find(x => x.labTestId === labTestId) !== undefined) {
      this.pendinglabTestsCopy = this.pendinglabTestsCopy.filter(x => x.labTestId !== labTestId);
      this.pendinglabTests = this.pendinglabTestsCopy;
      return;
    }

    // surely it is in submittedxyas
    this.submittedlabTestsCopy = this.submittedlabTestsCopy.filter(x => x.labTestId !== labTestId);
    this.submittedlabTests = this.submittedlabTestsCopy;
  }

  private removeAllLabTests(reportId: string) {
    if (this.pendinglabTestsCopy.find(x => x.patReportId === reportId) !== undefined) {
      this.pendinglabTestsCopy = this.pendinglabTestsCopy.filter(x => x.patReportId !== reportId);
      this.pendinglabTests = this.pendinglabTestsCopy;
      return;
    }

    // surely it is in submittedxyas
    this.submittedlabTestsCopy = this.submittedlabTestsCopy.filter(x => x.patReportId !== reportId);
    this.submittedlabTests = this.submittedlabTestsCopy;
  }
}
