import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UDashboardComponent } from './components/u-dashboard/u-dashboard.component';
import { UDefaultComponent } from './components/u-default/u-default.component';
import { MakeAppointmentComponent } from './components/make-appointment/make-appointment.component';
import { userComponentPaths } from './constants';
import { ManageAppointmentsComponent } from './components/manage-appointments/manage-appointments.component';
import { ReportsListComponent } from './components/manage-reports/reports-list/reports-list.component';
import { ManageUserProfileComponent } from './components/manage-user-profile/manage-user-profile.component';
import { TrackAppointmentComponent } from './components/track-appointment/track-appointment.component';
import { ReportViewerComponent } from './components/manage-reports/report-viewer/report-viewer.component';
import { PatReviewsComponent } from './components/pat-reviews/pat-reviews.component';
import { FeedbackComponent } from './components/feedback/feedback.component';
import { AllVisitsComponent } from './components/all-visits/all-visits.component';
import { IdentityGuard } from '../auth/auth-guards/identity.guard';
import { PermissionsGuard } from '../auth/auth-guards/permissions.guard';
import { roles } from '../auth/auth-constants';
import { PaymentViewComponent } from './components/payment-view/payment-view.component';

const routes: Routes = [
    {
        path: userComponentPaths.uDashboard,
        component: UDashboardComponent,
        canActivate: [IdentityGuard, PermissionsGuard],
        data: {role: roles.NormalUserRole},
        children: [
            {path: '', component: UDefaultComponent},
            {path: userComponentPaths.makeAppoint, component: MakeAppointmentComponent},
            {path: userComponentPaths.manageAppointments, component: ManageAppointmentsComponent},
            {path: userComponentPaths.trackAppointment, component: TrackAppointmentComponent},
            {path: userComponentPaths.reportList, component: ReportsListComponent},
            {path: userComponentPaths.viewReportDetail, component: ReportViewerComponent},
            {path: userComponentPaths.manageProfile, component: ManageUserProfileComponent},
            {path: userComponentPaths.patReviews, component: PatReviewsComponent},
            {path: userComponentPaths.patAllVisits, component: AllVisitsComponent},
            {path: userComponentPaths.patFeedback, component: FeedbackComponent},
            {path: userComponentPaths.patViewPayment, component: PaymentViewComponent},
        ]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
