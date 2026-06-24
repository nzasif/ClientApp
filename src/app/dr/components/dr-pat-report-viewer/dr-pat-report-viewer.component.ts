import { Component, OnInit, Input } from '@angular/core';
import { PatReportViewModel } from '../../models/pat-report-models';
import { PatReportService } from '../../services/pat-report.service';
import { ActivatedRoute } from '@angular/router';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-report-viewer',
  templateUrl: './dr-pat-report-viewer.component.html',
  styleUrls: ['./dr-pat-report-viewer.component.scss']
})
export class DrPatReportViewerComponent implements OnInit {

  constructor(
    private reportService: PatReportService,
    private route: ActivatedRoute,
    private appResponse: AppService
  ) { }

  report: PatReportViewModel = null;
  msg;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const reportId = params.get('reportId');

      this.getReport(reportId);
    });
  }

  private getReport(reportId: string) {
    this.reportService.getReportDetail(reportId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.report = res.result.patReport;
    });
  }
}
