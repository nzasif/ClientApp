import { Component, OnInit } from '@angular/core';
import { PatManageReportsService } from 'src/app/user/services/pat-manage-reports.service';
import { ActivatedRoute } from '@angular/router';
import { PatReportViewModel } from 'src/app/user/models/pat-report-models';
import { Location } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-report-viewer',
  templateUrl: './report-viewer.component.html',
  styleUrls: ['./report-viewer.component.scss']
})
export class ReportViewerComponent implements OnInit {

  report: PatReportViewModel = null;
  inProcess = false;

  constructor(
    private patReportService: PatManageReportsService,
    private route: ActivatedRoute,
    private location: Location,
    private dialog: MatDialog,
    private appResponse: AppService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(p =>  {
      if (p.has('reportId')) {
        this.patReportService.viewReportDetail(p.get('reportId')).subscribe(res => {
          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }

          this.report = res.result.patReport;
        });
      }
    });
  }

  // deleteReport(id) {
  //   this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
  //     if (r) {
  //       this.patReportService.deleteReport(id).subscribe(res => {
  //         if (res.error === null) {
  //           this.location.back();
  //           return;
  //         }

  //         this.appResponse.showResponse(res.error.message, 'error', 5);
  //       });
  //     }
  //   });
  // }

  toggleVisibility(id) {
    this.inProcess = true;

    this.patReportService.toggleReportVisibility(id).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.report.isVisible = !(this.report.isVisible);
    });
  }
}
