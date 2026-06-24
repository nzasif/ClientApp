import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { assistantComponentPaths } from './constants';
import { DrHolidayManageComponent } from './components/dr-holliday-manage/dr-holiday-manage.component';
import { AppointmentListComponent } from './components/appointments-manager/appointment-list.component';
import { PracTimeManageComponent } from './components/prac-time-manage/prac-time-manage.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DrFeedbackComponent } from './components/dr-feedback/dr-feedback.component';
import { AppointmentDetailComponent } from './components/appointments-manager/appointment-detail/appointment-Detail.component';
import { IdentityGuard } from 'src/app/auth/auth-guards/identity.guard';
import { PermissionsGuard } from 'src/app/auth/auth-guards/permissions.guard';
import { roles } from 'src/app/auth/auth-constants';

const routes: Routes = [
  {
    path: assistantComponentPaths.assistantDashboard,
    component: DashboardComponent,
    canActivate: [IdentityGuard, PermissionsGuard],
    data: {role: roles.DrAssistantRole},
    children: [
      {path: assistantComponentPaths.manageAppointments, component: AppointmentListComponent},
      {path: assistantComponentPaths.viewAppointDetail, component: AppointmentDetailComponent},
      {path: assistantComponentPaths.manageDrHolidays, component: DrHolidayManageComponent},
      {path: assistantComponentPaths.manageDrPracTimes, component: PracTimeManageComponent},
      {path: assistantComponentPaths.drFeedback, component: DrFeedbackComponent},
      {path: '**', component: AppointmentListComponent},
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AssistantRoutingModule { }
