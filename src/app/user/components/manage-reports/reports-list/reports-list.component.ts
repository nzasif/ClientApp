import { Component, OnInit } from '@angular/core';
import { PatReportShortViewModel } from '../../../models/pat-report-models';
import { userRoutes } from 'src/app/user/constants';
import { PatManageReportsService } from 'src/app/user/services/pat-manage-reports.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-reports-list',
  templateUrl: './reports-list.component.html',
  styleUrls: ['./reports-list.component.scss']
})
export class ReportsListComponent implements OnInit {

  allPatReports: PatReportShortViewModel[] = null;

  viewReportDetailRoute = userRoutes.viewReportDetailRoute;

  constructor(
    private patReportService: PatManageReportsService,
    private appResponse: AppService,
  ) { }

  ngOnInit(): void {
    this.patReportService.getAllReports().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.allPatReports = res.result.patReports;
    });
  }

}
