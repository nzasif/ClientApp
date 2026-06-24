import { Component, OnInit } from '@angular/core';
import { PatReportService } from '../../services/pat-report.service';
import { AppointmentService } from '../../assistant/services/appointment.service';
import { PatReportCreateModel, InitReportViewModel } from '../../models/pat-report-models';
import { MatDialog } from '@angular/material/dialog';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { AppService } from 'src/app/shared/services/app.service';
import { IPatDiagnosisReport } from '../../interfaces/pat-report-interfaces';

@Component({
  selector: 'app-dr-pat-report',
  templateUrl: './dr-pat-report.component.html',
  styleUrls: ['./dr-pat-report.component.scss']
})
export class DrPatReportComponent implements OnInit {

  inProcess = false;
  // report will be initialized from this component
  // ...............................
  constructor(
    private reportService: PatReportService,
    private appointmentService: AppointmentService,
    private appResponse: AppService,
    private dialog: MatDialog
  ) { }

  /////// diagnosis report /////////////
  symptoms = '';
  diagnosis = '';
  remarks = '';
  ////// diagnosis report ///////

  // the currrent initReport.....
  intitReportView: InitReportViewModel;

  ngOnInit(): void {
    this.appointmentService.currentAppointmentSubject.subscribe(ap => {
      // first reset form
      this.resetFormFields();

      // init method also next the current report change subject
      this.reportService.initReport({
        appointId: ap.appointId,
        patId: ap.patId,
        drPracTimeName: ap.drPracTimeName
      }).subscribe(res => {
        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 5);
          return;
        }

        this.intitReportView = res.result.initReport;

        this.reportService.getTodayDiagnosisReport(this.intitReportView.patReportId).then(diagRp => {
          if (diagRp !== null) {
            this.diagnosis = diagRp.diagnosis;
            this.remarks = diagRp.remarks;
            this.symptoms = diagRp.symptoms;
          }
        });
      });
    });

    // may be removed
    this.reportService.reportCanceledSubject.subscribe(r => {
    });

    // may be removed
    this.reportService.reportStatusChangeSubject.subscribe(r => {
    });
  }

  generateReport() {
    if (this.intitReportView === undefined) {
      this.appResponse.showResponse(
        'Report is not yet init, click on one of the appointment first.', 'error', 5);
      return;
    }
    // if all validation checks passed
    const patReportCreateModel: PatReportCreateModel = {
      patReportId: this.intitReportView.patReportId,
      diagnosis: this.diagnosis,
      symptoms: this.symptoms,
      remarks: this.remarks
    };

    this.inProcess = true;

    this.reportService.generateReport(patReportCreateModel).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.appResponse.showResponse('Successfully generated', 'success', 5);
    });
  }

  reOpenReport() {
    this.reportService.reOpenReport(this.intitReportView.patReportId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
      }
    });
  }

  cancelReport() {
    if (this.intitReportView === undefined) {
      this.appResponse.showResponse('Report is not inited yet', 'error', 5);
      return;
    }

    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.inProcess = true;

        this.reportService.removeReport(this.intitReportView.patReportId).subscribe(res => {
          this.inProcess = false;

          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }
          this.appResponse.showResponse('canceled', 'success', 2);
          this.resetFormFields();
        });
      }
    });
  }

  // called on focusChanged of related from fields
  saveDiagnosisReport() {
    if (this.intitReportView !== null && this.intitReportView !== undefined) {
      const diagReport: IPatDiagnosisReport = {
        patReportId: this.intitReportView.patReportId,
        diagnosis: this.diagnosis,
        symptoms: this.symptoms,
        remarks: this.remarks,
        isPending: this.intitReportView.isPending,
        reportDate: '',
      };

      this.reportService.saveDiagnosisReport(diagReport);
    }
  }

  resetFormFields() {
    // clear the form
    this.diagnosis = '';
    this.remarks = '';
    this.symptoms = '';
  }
}
