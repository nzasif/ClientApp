import { Component, OnInit } from '@angular/core';
import { pharmacyRoutes } from '../../constants';
import { IHeaderMenuType, INavLink } from 'src/app/shared/interfaces/dashboard-header-interfaces';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor() { }

  headerMenu: IHeaderMenuType = {
    title: 'Settings',
    icon: 'settings',
    links: [
      {title: 'View Prescriptions', href: pharmacyRoutes.viewPrescriptions, params: '', icon: ''},
      {title: 'View Drugs', href: pharmacyRoutes.listDrugs, params: '', icon: ''},
      {title: 'Add Drug', href: pharmacyRoutes.addDrug, params: '', icon: ''},
    ]
  };

  topNavLinks: INavLink[] = [
    {title: 'View Prescriptions', href: pharmacyRoutes.viewPrescriptions, params: '', icon: ''},
    {title: 'View Drugs', href: pharmacyRoutes.listDrugs, params: '', icon: ''},
    {title: 'Add Drug', href: pharmacyRoutes.addDrug, params: '', icon: ''},
  ];

  ngOnInit(): void {
  }

}
