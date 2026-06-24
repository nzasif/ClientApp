import { Component, OnInit } from '@angular/core';
import { DrProgressService } from 'src/app/dr/services/dr-progress.service';
import { YearlyProgressViewModel } from 'src/app/dr/models/dr-progress-models';
import { drRoutes } from 'src/app/dr/constants';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-yearly-progress',
  templateUrl: './yearly-progress.component.html',
  styleUrls: ['./yearly-progress.component.scss']
})
export class YearlyProgressComponent implements OnInit {

  inProcess = false;

  appointYearlyData: any[] = [];
  visitsYearlyData: any[] = [];
  drugProfitYearlyData: any[] = [];
  labFeeYearlyData: any[] = [];
  xrayFeeYearlyData: any[] = [];
  drFeeYearlyData: any[] = [];

  progressYear = 2020;

  // for search
  yearArray: number[] = [];

  // for table
  monthsArray: number[] = [];

  monthlyProgressRoute = drRoutes.drMonthlyProgresssRoute;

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

    this.getYearlyProgress();
  }

  getYearlyProgress() {
    if (this.progressYear < 2020) {
      this.appResponse.showResponse('Could not found any thing for this year.', 'error', 5);
      return;
    }

    this.drProgressService.getYearlyProgress(this.progressYear).subscribe(res => {
      if (res.error !== null) {
        this.inProcess = false;
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      const yearlyProgress = res.result.yearlyProgress as YearlyProgressViewModel;

      this.prepareYearlyData(yearlyProgress);
      this.inProcess = false;
    });
  }

  private prepareYearlyData(data: YearlyProgressViewModel) {
    data.totalAppointments.forEach(ap => {
      this.appointYearlyData.push({
        name: `${ap.monthOfYear}`,
        value: ap.sum
      });
    });

    // to detect change
    this.appointYearlyData = [...this.appointYearlyData];

    data.totalVisits.forEach(v => {
      this.visitsYearlyData.push({
        name: `${v.monthOfYear}`,
        value: v.sum
      });
    });

    this.visitsYearlyData = [...this.visitsYearlyData];

    data.totalDrugsProfit.forEach(d => {
      this.drugProfitYearlyData.push({
        name: `${d.monthOfYear}`,
        value: d.sum
      });
    });

    this.drugProfitYearlyData = [...this.drugProfitYearlyData];

    data.totalLabFee.forEach(d => {
      this.labFeeYearlyData.push({
        name: `${d.monthOfYear}`,
        value: d.sum
      });
    });

    this.labFeeYearlyData = [...this.labFeeYearlyData];

    data.totalXrayFee.forEach(d => {
      this.xrayFeeYearlyData.push({
        name: `${d.monthOfYear}`,
        value: d.sum
      });
    });

    this.xrayFeeYearlyData = [...this.xrayFeeYearlyData];

    data.totalDrFee.forEach(d => {
      this.drFeeYearlyData.push({
        name: `${d.monthOfYear}`,
        value: d.sum
      });
    });

    this.drFeeYearlyData = [...this.drFeeYearlyData];
  }
}
