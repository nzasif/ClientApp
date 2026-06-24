import { Component, OnInit } from '@angular/core';
import { homeRoutes } from './constants';
import { authRoutes } from '../auth/auth-constants';
import { INavLink, IHeaderMenuType } from '../shared/interfaces/dashboard-header-interfaces';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent implements OnInit {

  headerTitle = 'Cloud Clinic';

  headerMenu: IHeaderMenuType = {
    title: 'Settings',
    icon: 'settings',
    links: [
    ]
  };

  topNavLinks: INavLink[] = [
    {title: 'Search Drs', href: homeRoutes.searchDrUrl, params: '', icon: ''},
    {title: ' help', href: '/home/help', params: '', icon: ''},
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
