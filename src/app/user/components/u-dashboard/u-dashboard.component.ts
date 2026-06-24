import { Component, OnInit } from '@angular/core';
import { IHeaderMenuType, INavLink } from 'src/app/shared/Interfaces/dashboard-header-interfaces';
import { userRoutes } from '../../constants';
import { homeRoutes } from 'src/app/home/constants';

@Component({
  selector: 'app-u-dashboard',
  templateUrl: './u-dashboard.component.html',
  styleUrls: ['./u-dashboard.component.scss']
})
export class UDashboardComponent implements OnInit {

  constructor() { }
  headerTitle = 'Cloud Clinic';

  headerMenu: IHeaderMenuType = {
    title: 'Menu',
    icon: '',
    links: [
      {title: 'Search Dr.', href: homeRoutes.searchDrUrl, params: '', icon: ''},
      {title: 'Appointments', href: userRoutes.manageAppointmentRoute, params: '', icon: 'appoints.png'},
      {title: 'Reviews', href: userRoutes.patReviewsRoute, params: '', icon: 'review.png'},
      {title: 'Medical History', href: userRoutes.patAllVisits, params: '', icon: 'visit.png'},
      {title: 'Manage profile', href: userRoutes.manageProfileRoute, params: '', icon: 'profile.png'},
    ]
  };

  topNavLinks: INavLink[] = [
    {title: 'Appointments', href: userRoutes.manageAppointmentRoute, params: '', icon: ''},
    {title: 'Search Dr.', href: homeRoutes.searchDrUrl, params: '', icon: ''},
  ];

  sideNavLinks: IHeaderMenuType[] = [
    {
      title: 'Medical History',
      icon: 'timetable.png',
      links: [
        {title: 'Appointments', href: userRoutes.manageAppointmentRoute, params: '', icon: 'appoints.png'},
        {title: 'Visits', href: userRoutes.patAllVisits, params: '', icon: 'visit.png'},
      ]
    },
    {
      title: 'Actions',
      icon: 'setting.png',
      links: [
        {title: 'Manage profile', href: userRoutes.manageProfileRoute, params: '', icon: 'profile.png'},
        {title: 'Reviews', href: userRoutes.patReviewsRoute, params: '', icon: 'review.png'},
        {title: 'Search Dr.', href: homeRoutes.searchDrUrl, params: '', icon: ''},
      ]
    },
  ];

  ngOnInit(): void {
  }

}
