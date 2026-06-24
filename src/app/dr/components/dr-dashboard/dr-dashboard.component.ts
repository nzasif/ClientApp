import { Component, OnInit } from '@angular/core';
import { IHeaderMenuType, INavLink } from 'src/app/shared/interfaces/dashboard-header-interfaces';
import { pharmacyRoutes } from '../../pharmacy/constants';
import { drRoutes } from '../../constants';
import { assistantRoutes } from '../../assistant/constants';

@Component({
  selector: 'app-dr-dashboard',
  templateUrl: './dr-dashboard.component.html',
  styleUrls: ['./dr-dashboard.component.scss']
})

export class DrDashboardComponent implements OnInit {

  constructor() { }

  headerTitle = 'Cloud Clinic';

  headerMenu: IHeaderMenuType = {
    title: 'Settings',
    icon: 'setting.png',
    links: [
      {title: 'Check patient', href: drRoutes.drCheckPat, params: '', icon: 'check-pat.png'},
      {title: 'Manage appointments', href: assistantRoutes.manageAppointments, params: '', icon: 'appoints.png'},
      {title: 'Manage Account', href: drRoutes.drManageAccount, params: '', icon: 'profile.png'},
      {title: 'Manage Staff', href: drRoutes.staffList, params: '', icon: 'setting.png'},
      {title: 'Manage Prac.Times', href: assistantRoutes.managePracTimes, params: '', icon: 'timetable.png'},
      {title: 'Feedback', href: assistantRoutes.drFeedbackRoute, params: '', icon: 'review.png'},
      {title: 'Manage Holidays', href: assistantRoutes.manageHolidays, params: '', icon: 'holidays.png'},
      {title: 'Pharmacy', href: pharmacyRoutes.listDrugs, params: '', icon: 'pharmacy.png'},
      {title: 'Check Visits', href: drRoutes.viewVisitsRoute, params: '', icon: 'visit.png'},
      {title: 'Pat. Reviews', href: drRoutes.drReviewsRoute, params: '', icon: 'review.png'},
      {title: ' help', href: '/home/help', params: '', icon: ''},
    ]
  };

  topNavLinks: INavLink[] = [
    {title: 'Check patient', href: drRoutes.drCheckPat, params: '', icon: 'check-pat.png'},
  ];

  sideNavLinks: IHeaderMenuType[] = [
    {
      title: 'Activities',
      icon: 'activities.png',
      links: [
        {title: 'Check patient', href: drRoutes.drCheckPat, params: '', icon: 'check-pat.png'},
        {title: 'Manage Account', href: drRoutes.drManageAccount, params: '', icon: 'profile.png'},
      ]
    },
    {
      title: 'Manage Clinic',
      icon: 'manage.png',
      links: [
        {title: 'Pharmacy', href: pharmacyRoutes.listDrugs, params: '', icon: 'pharmacy.png'},
        {title: 'Manage Staff', href: drRoutes.staffList, params: '', icon: 'setting.png'},
        {title: 'Manage appointments', href: assistantRoutes.manageAppointments, params: '', icon: 'appoints.png'},
        {title: 'Manage Hollidays', href: assistantRoutes.manageHolidays, params: '', icon: 'holidays.png'},
        {title: 'Manage Practice Times', href: assistantRoutes.managePracTimes, params: '', icon: 'timetable.png'},
      ]
    },
    {
      title: 'Progress',
      icon: 'progress.png',
      links: [
        {title: 'Monthly Progress', href: drRoutes.drMonthlyProgresssRoute, params: '', icon: 'progress.png'},
        {title: 'Yearly Progress', href: drRoutes.drYearlyProgresssRoute, params: '', icon: 'progress.png'},
      ]
    },
    {
      title: 'FeedBack',
      icon: 'chat.png',
      links: [
        {title: 'Messges', href: drRoutes.viewVisitsRoute, params: '', icon: 'messages.png'},
        {title: 'Pat. Reviews', href: drRoutes.drReviewsRoute, params: '', icon: 'review.png'},
      ]
    },
    {
      title: 'View Visits',
      icon: 'visit.png',
      links: [
        {title: 'All Visits', href: drRoutes.viewVisitsRoute, params: '', icon: 'visit.png'},
      ]
    }
  ];

  ngOnInit(): void {
  }

}
