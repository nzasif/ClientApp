import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssistantRoutingModule } from './assistant-routing.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatModule } from 'src/app/mat/mat.module';
import { AppointmentDetailComponent } from './components/appointments-manager/appointment-detail/appointment-Detail.component';
import { PracTimeManageComponent } from './components/prac-time-manage/prac-time-manage.component';
import { DrHolidayManageComponent } from './components/dr-holliday-manage/dr-holiday-manage.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FlexLayoutModule } from '@angular/flex-layout';
import { AppointmentListComponent } from './components/appointments-manager/appointment-list.component';
import { DrFeedbackComponent } from './components/dr-feedback/dr-feedback.component';
import { DrReplyComponent } from './components/dr-feedback/dr-reply/dr-reply.component';
import { DrMessagesComponent } from './components/dr-feedback/dr-messages/dr-messages.component';



@NgModule({
  declarations: [
    DashboardComponent,
    PracTimeManageComponent,
    DrHolidayManageComponent,
    AppointmentDetailComponent,
    AppointmentListComponent,
    DrFeedbackComponent,
    DrReplyComponent,
    DrMessagesComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    FlexLayoutModule,
    AssistantRoutingModule,
    SharedModule,
    MatModule,
  ],
  exports: []
})
export class AssistantModule { }
