import { NgModule } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

import {DrRoutingModule} from './dr-routing.module';
import { DrPatReportGenModule } from './dr-pat-report-gen/dr-pat-report-gen.module';
import { SharedModule } from '../shared/shared.module';
import { DrAsideComponent } from './components/dr-aside/dr-aside.component';
import { DrDashboardComponent } from './components/dr-dashboard/dr-dashboard.component';
import { DrDefaultComponent } from './components/dr-default/dr-default.component';
import { DrViewVisitsComponent } from './components/dr-view-visits/dr-view-visits.component';
import { DrManageAccountComponent } from './components/dr-manage-account/dr-manage-account.component';
import { CreateStaffComponent } from './components/dr-manage-staff/create-staff/create-staff.component';
import { StaffListComponent } from './components/dr-manage-staff/staff-list.component';
import { DrPatReportViewerComponent } from './components/dr-pat-report-viewer/dr-pat-report-viewer.component';
import { StaffDetailsComponent } from './components/dr-manage-staff/staff-details/staff-details.component';
import { MatModule } from '../mat/mat.module';
import { UpdateStaffComponent } from './components/dr-manage-staff/update-staff/update-staff.component';
import { MonthlyProgressComponent } from './components/dr-progress/monthly-progress/monthly-progress.component';
import { YearlyProgressComponent } from './components/dr-progress/yearly-progress/yearly-progress.component';
import { DrReviewsComponent } from './components/dr-reviews/dr-reviews.component';
import { DrViewPaymentComponent } from './components/dr-view-payment/dr-view-payment.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { NgxSpinnerModule } from 'ngx-spinner';

@NgModule({
  declarations: [
    DrAsideComponent,
    DrDashboardComponent,
    DrDefaultComponent,
    DrViewVisitsComponent,
    DrManageAccountComponent,
    DrPatReportViewerComponent,
    CreateStaffComponent,
    StaffListComponent,
    StaffDetailsComponent,
    UpdateStaffComponent,
    MonthlyProgressComponent,
    YearlyProgressComponent,
    DrReviewsComponent,
    DrViewPaymentComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    FlexLayoutModule,
    MatModule,
    DrPatReportGenModule,
    DrRoutingModule,
    SharedModule,
    NgxChartsModule,
    NgxSpinnerModule
  ]
})
export class DrModule { }
