import { Component, OnInit } from '@angular/core';
import { IHeaderMenuType, INavLink } from 'src/app/shared/interfaces/dashboard-header-interfaces';
import { assistantRoutes } from '../../constants';
import { AssistantSignalRService } from '../../services/signal-r/assistant-signal-r.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor(
    private assistantSignalr: AssistantSignalRService
  ) {
    assistantSignalr.connectToHub().catch(er => console.log(er));
   }

  headerTitle = 'Cloud Clinic';

  headerMenu: IHeaderMenuType = {
    title: 'Settings',
    icon: 'settings',
    links: [
      {title: 'View appointments', href: assistantRoutes.manageAppointments, params: '', icon: ''},
      {title: 'Manage Prac-Times', href: assistantRoutes.assistManageDrPracTimes, params: '', icon: ''},
      {title: 'Manage Holidays', href: assistantRoutes.manageHolidays, params: '', icon: ''},
    ]
  };

  topNavLinks: INavLink[] = [
    {title: 'Feedback', href: assistantRoutes.drFeedbackRoute, params: '', icon: ''},
  ];

  ngOnInit(): void {
  }

}
