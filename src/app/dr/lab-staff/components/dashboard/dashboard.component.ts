import { Component, OnInit } from '@angular/core';
import { IHeaderMenuType } from 'src/app/shared/interfaces/dashboard-header-interfaces';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor() { }

  headerTitle = 'Cloud Clinic';
  headerMenu: IHeaderMenuType = {
    title: 'Settings',
    icon: 'settings',
    links: [
    ]
  };

  ngOnInit(): void {
  }

}
