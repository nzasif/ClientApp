import { Component, OnInit } from '@angular/core';
import { IHeaderMenuType } from 'src/app/shared/interfaces/dashboard-header-interfaces';
import { assistantRoutes } from 'src/app/dr/assistant/constants';
import { accountantRoutes } from '../../constants';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor() { }

  headerTitle = 'Accountant';
  headerMenu: IHeaderMenuType = {
    title: 'Settings',
    icon: 'settings',
    links: [
      {title: 'View appointments', href: accountantRoutes.viewPaymentsRoute, params: '', icon: ''}
    ]
  };

  ngOnInit(): void {
  }
}
