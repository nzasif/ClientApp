import { Component, OnInit, Input } from '@angular/core';
import { IHeaderMenuType } from '../../../Interfaces/dashboard-header-interfaces';

@Component({
  selector: 'app-dashboard-nav',
  templateUrl: './dashboard-nav.component.html',
  styleUrls: ['./dashboard-nav.component.scss']
})
export class DashboardNavComponent implements OnInit {

  @Input() sideNavLinks: IHeaderMenuType[];

  constructor() { }

  ngOnInit(): void {
  }

}
