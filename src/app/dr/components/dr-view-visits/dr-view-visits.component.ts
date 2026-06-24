import { Component, OnInit } from '@angular/core';
import { DrVisitsService } from '../../services/dr-visits.service';
import { VisitViewModel } from '../../models/dr-progress-models';
import { drRoutes } from '../../constants';
import { assistantRoutes } from '../../assistant/constants';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-view-visits',
  templateUrl: './dr-view-visits.component.html',
  styleUrls: ['./dr-view-visits.component.scss']
})
export class DrViewVisitsComponent implements OnInit {

  inProcess = false;

  visits: VisitViewModel[];

  visitsMonth = 7;
  visitsYear = 2020;

  monthsArray: number[] = [];
  yearArray: number[] = [];

  // routes
  reportViewRoute = drRoutes.viewReport;
  appointViewRoute = assistantRoutes.viewAppointDetail;
  paymentViewRoute = drRoutes.drViewPayment;

  constructor(
    private drVisitsService: DrVisitsService,
    private appResponse: AppService
  ) { }

  ngOnInit(): void {
    for (let y = 2020; y < 2090; y++) {
      this.yearArray.push(y);
    }

    for (let m = 1; m <= 12; m++) {
      this.monthsArray.push(m);
    }

    this.searchVisits();
  }

  searchVisits() {
    if (this.visitsMonth > 12 || this.visitsMonth < 1 || this.visitsYear < 2020) {
      this.appResponse.showResponse('Month or year is not in range', 'error', 5);
      return;
    }

    this.inProcess = true;

    this.drVisitsService.getAllVisits(this.visitsYear, this.visitsMonth).subscribe(res => {
      this.inProcess = false;
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      this.visits = res.result.visits;
    });
  }
}
