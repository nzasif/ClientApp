import { Component, OnInit } from '@angular/core';
import { PatVisitsService } from 'src/app/user/services/pat-visits.service';
import { VisitedDrsViewModel } from 'src/app/user/models/pat-review-models';
import { userRoutes } from 'src/app/user/constants';

@Component({
  selector: 'app-all-visits',
  templateUrl: './all-visits.component.html',
  styleUrls: ['./all-visits.component.scss']
})
export class AllVisitsComponent implements OnInit {

  allVisits: VisitedDrsViewModel[] = null;

  patConversationRoute = userRoutes.patFeedbackRoute;
  viewReportDetailRoute = userRoutes.viewReportDetailRoute;
  paymentViewRoute = userRoutes.patViewPaymentRoute;

  constructor(
    private patVisitsService: PatVisitsService
  ) { }

  ngOnInit(): void {
    this.patVisitsService.getAllVisitedDrsInfo().subscribe(res => {
      if (res.error !== null) {
        return;
      }

      this.allVisits = res.result.allVisitedDrs;
    });
  }

}
