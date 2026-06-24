import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { UserRoutingModule } from './user-routing.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MakeAppointmentComponent } from './components/make-appointment/make-appointment.component';
import { ManageAppointmentsComponent } from './components/manage-appointments/manage-appointments.component';
import { ReportsListComponent } from './components/manage-reports/reports-list/reports-list.component';
import { ReportViewerComponent } from './components/manage-reports/report-viewer/report-viewer.component';
import { UDashboardComponent } from './components/u-dashboard/u-dashboard.component';
import { UDefaultComponent } from './components/u-default/u-default.component';
import { MatModule } from '../mat/mat.module';
import { ManageUserProfileComponent } from './components/manage-user-profile/manage-user-profile.component';
import { TrackAppointmentComponent } from './components/track-appointment/track-appointment.component';
import { FeedbackComponent } from './components/feedback/feedback.component';
import { ManageReviewComponent } from './components/pat-reviews/manage-review/manage-review.component';
import { PatReviewsComponent } from './components/pat-reviews/pat-reviews.component';
import { AllVisitsComponent } from './components/all-visits/all-visits.component';
import { ConversationComponent } from './components/feedback/conversation/conversation.component';
import { SendMessageComponent } from './components/feedback/send-message/send-message.component';
import { PaymentViewComponent } from './components/payment-view/payment-view.component';

@NgModule({
  declarations: [
    UDashboardComponent,
    UDefaultComponent,
    MakeAppointmentComponent,
    ManageAppointmentsComponent,
    ReportsListComponent,
    ReportViewerComponent,
    MakeAppointmentComponent,
    ManageUserProfileComponent,
    TrackAppointmentComponent,
    PatReviewsComponent,
    ManageReviewComponent,
    FeedbackComponent,
    AllVisitsComponent,
    ConversationComponent,
    SendMessageComponent,
    PaymentViewComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    UserRoutingModule,
    FlexLayoutModule,
    MatModule,
    SharedModule,
  ]
})
export class UserModule { }
