import { Component, OnInit } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import { PatMedHistoryService } from '../../services/pat-med-history.service';
import { PatMedHistoryViewModel } from '../../models/pat-report-models';
import { AppointmentService } from '../../assistant/services/appointment.service';
import { drRoutes } from '../../constants';

@Component({
  selector: 'app-dr-pat-history',
  templateUrl: './dr-pat-history.component.html',
  styleUrls: ['./dr-pat-history.component.scss']
})
export class DrPatHistoryComponent implements OnInit {

  constructor(
    private patMedHistoryService: PatMedHistoryService,
    private appointService: AppointmentService
  ) {}

  viewReportRoute = drRoutes.viewReport;

  patMedHistories: PatMedHistoryViewModel[] = [];
  msg;

    ngOnInit(): void {
      this.getPatMedHistory();
  }

  private getPatMedHistory() {
    this.appointService.currentAppointmentSubject.subscribe(ap => {
      this.patMedHistoryService.getPatMedHistory(ap.patId).subscribe(res => {
        if (res.error !== null) {
          this.msg = res.error.message;
          return;
        }

        this.patMedHistories = res.result.patMedHistory;
      });
    });
  }
}
