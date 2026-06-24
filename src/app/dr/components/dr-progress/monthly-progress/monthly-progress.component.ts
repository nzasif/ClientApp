import { Component, OnInit } from '@angular/core';
import { MonthlyProgressViewModel } from 'src/app/dr/models/dr-progress-models';
import { DrProgressService } from 'src/app/dr/services/dr-progress.service';
import { drRoutes } from 'src/app/dr/constants';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-monthly-progress',
  templateUrl: './monthly-progress.component.html',
  styleUrls: ['./monthly-progress.component.scss']
})
export class MonthlyProgressComponent implements OnInit {

  inProcess = false;

  appointMonthlyData: any[] = [];
  visitsMonthlyData: any[] = [];
  drugProfitMonthlyData: any[] = [];
  labFeeMonthlyData: any[] = [];
  xrayFeeMonthlyData: any[] = [];
  drFeeMonthlyData: any[] = [];

  progressMonth = 7;
  progressYear = 2020;

  // for search select
  monthsArray: number[] = [];
  yearArray: number[] = [];

  yearlyProgressRoute = drRoutes.drYearlyProgresssRoute;

  constructor(
    private drProgressService: DrProgressService,
    private appResponse: AppService
  ) { }

  ngOnInit(): void {
    for (let y = 2020; y < 2090; y++) {
      this.yearArray.push(y);
    }

    for (let m = 1; m <= 12; m++) {
      this.monthsArray.push(m);
    }

    this.getMonthlyProgress();
  }

  getMonthlyProgress() {
    if (this.progressMonth > 12 || this.progressMonth < 1 || this.progressYear < 2020) {
      this.appResponse.showResponse('Month must be between 1-12', 'error', 5);
      return;
    }

    this.inProcess = true;

    this.drProgressService.getMonthlyProgress(this.progressYear, this.progressMonth).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        this.inProcess = false;
        return;
      }

      this.prepareMonthlyData(res.result.monthlyProgress);
      this.inProcess = false;
    });
  }

  private prepareMonthlyData(data: MonthlyProgressViewModel) {
    data.totalAppointments.forEach(ap => {
      this.appointMonthlyData.push({
        name: `day ${ap.dayOfMonth}`,
        value: ap.sum
      });
    });

    // to detect change
    this.appointMonthlyData = [...this.appointMonthlyData];

    data.totalVisits.forEach(v => {
      this.visitsMonthlyData.push({
        name: `day ${v.dayOfMonth}`,
        value: v.sum
      });
    });

    this.visitsMonthlyData = [...this.visitsMonthlyData];

    data.totalDrugsProfit.forEach(d => {
      this.drugProfitMonthlyData.push({
        name: `day ${d.dayOfMonth}`,
        value: d.sum
      });
    });

    this.drugProfitMonthlyData = [...this.drugProfitMonthlyData];

    data.totalLabFee.forEach(d => {
      this.labFeeMonthlyData.push({
        name: `day ${d.dayOfMonth}`,
        value: d.sum
      });
    });

    this.labFeeMonthlyData = [...this.labFeeMonthlyData];

    data.totalXrayFee.forEach(d => {
      this.xrayFeeMonthlyData.push({
        name: `day ${d.dayOfMonth}`,
        value: d.sum
      });
    });

    this.xrayFeeMonthlyData = [...this.xrayFeeMonthlyData];

    data.totalDrFee.forEach(d => {
      this.drFeeMonthlyData.push({
        name: `day ${d.dayOfMonth}`,
        value: d.sum
      });
    });

    this.drFeeMonthlyData = [...this.drFeeMonthlyData];
  }
}
