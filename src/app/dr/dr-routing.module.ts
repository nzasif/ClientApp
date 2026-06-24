import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DrPatReportGenComponent } from './dr-pat-report-gen/dr-pat-report-gen.component';
import { IdentityGuard } from '../auth/auth-guards/identity.guard';
import { DrDashboardComponent } from './components/dr-dashboard/dr-dashboard.component';
import { DrDefaultComponent } from './components/dr-default/dr-default.component';
import { DrManageAccountComponent } from './components/dr-manage-account/dr-manage-account.component';
import { StaffListComponent } from './components/dr-manage-staff/staff-list.component';
import { drComponentPaths } from './constants';
import { DrPatReportViewerComponent } from './components/dr-pat-report-viewer/dr-pat-report-viewer.component';
import { DrViewVisitsComponent } from './components/dr-view-visits/dr-view-visits.component';
import { MonthlyProgressComponent } from './components/dr-progress/monthly-progress/monthly-progress.component';
import { YearlyProgressComponent } from './components/dr-progress/yearly-progress/yearly-progress.component';
import { DrReviewsComponent } from './components/dr-reviews/dr-reviews.component';
import { PermissionsGuard } from '../auth/auth-guards/permissions.guard';
import { roles } from '../auth/auth-constants';
import { DrViewPaymentComponent } from './components/dr-view-payment/dr-view-payment.component';
import { CreateStaffComponent } from './components/dr-manage-staff/create-staff/create-staff.component';
import { StaffDetailsComponent } from './components/dr-manage-staff/staff-details/staff-details.component';
import { UpdateStaffComponent } from './components/dr-manage-staff/update-staff/update-staff.component';

const routes: Routes = [
  {
    path: drComponentPaths.drDashboard,
    component: DrDashboardComponent,
    canActivate: [IdentityGuard, PermissionsGuard],
    data: {role: roles.DrRole},
    children: [
      {
        path: drComponentPaths.drDefault,
        component: DrDefaultComponent,
        children: [
          { path: drComponentPaths.drMonthlyProgress, component: MonthlyProgressComponent },
          { path: drComponentPaths.drYearlyProgress, component: YearlyProgressComponent },
        ]
      },
      { path: drComponentPaths.drCheckPat, component: DrPatReportGenComponent },
      { path: drComponentPaths.viewReport, component: DrPatReportViewerComponent },
      { path: drComponentPaths.drManageAccount, component: DrManageAccountComponent},
      { path: drComponentPaths.drViewVisits, component: DrViewVisitsComponent},
      { path: drComponentPaths.staffList, component: StaffListComponent },
      { path: drComponentPaths.staffCreate, component: CreateStaffComponent },
      { path: drComponentPaths.staffDetail, component: StaffDetailsComponent },
      { path: drComponentPaths.staffUpdate, component: UpdateStaffComponent },
      { path: drComponentPaths.drReviews, component: DrReviewsComponent },
      { path: drComponentPaths.drViewPayment, component: DrViewPaymentComponent }
    ]
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
  ],
  exports: [RouterModule]
})
export class DrRoutingModule { }
