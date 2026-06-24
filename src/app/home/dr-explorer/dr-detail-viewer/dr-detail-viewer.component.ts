import { Component, OnInit } from '@angular/core';
import { DrSearchService } from '../../services/dr-search.service';
import { ActivatedRoute } from '@angular/router';
import { PatDrDetailViewModel } from '../../models/dr-search-models';
import { userRoutes } from 'src/app/user/constants';

@Component({
  selector: 'app-dr-detail-viewer',
  templateUrl: './dr-detail-viewer.component.html',
  styleUrls: ['./dr-detail-viewer.component.scss']
})
export class DrDetailViewerComponent implements OnInit {
  msg: string;

  drDetail: PatDrDetailViewModel = null;

  makeAppointUrl = userRoutes.makeAppointRoute;

  constructor(
    private drSearchService: DrSearchService,
    private route: ActivatedRoute
    ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      if (params.has('drId')) {
        this.getDrDetail(params.get('drId'));
        return;
      }

      this.msg = 'nothing to display';
    });
  }

  private getDrDetail(drId) {
    this.drSearchService.getDrDetail(drId).subscribe(res => {
      if (res.error !== null) {
        this.msg = res.error.message;
        return;
      }

      this.drDetail = res.result.drDetail;
      // when making appointment this will be used
      sessionStorage.setItem('drDetail', JSON.stringify(this.drDetail));
    });
  }
}
