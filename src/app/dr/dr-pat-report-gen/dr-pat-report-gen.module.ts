import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatModule } from 'src/app/mat/mat.module';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';

import { DrPatHistoryComponent } from './dr-pat-history/dr-pat-history.component';
import { DrPatDrugsFormComponent } from './dr-pat-report/dr-pat-drugs-form/dr-pat-drugs-form.component';
import { DrPatReportComponent } from './dr-pat-report/dr-pat-report.component';
import { DrPatReportGenComponent } from './dr-pat-report-gen.component';
import { DrPatientsQComponent } from './dr-patients-q/dr-patients-q.component';
import { DrPatTestReferFormComponent } from './dr-pat-test-refer-form/dr-pat-test-refer-form.component';
import { DrPatXrayReferFormComponent } from './dr-pat-xray-refer-form/dr-pat-xray-refer-form.component';
import { ShortPatNamePipe } from './custom-pipes/short-pat-name.pipe';
import { DrPatTestResultsFormComponent } from './dr-pat-test-refer-form/dr-pat-test-results-form/dr-pat-test-results-form.component';
import { DrPatXrayResultsFormComponent } from './dr-pat-xray-refer-form/dr-pat-xray-results-form/dr-pat-xray-results-form.component';
import { NgxSpinnerModule } from 'ngx-spinner';
@NgModule({
  declarations: [
    DrPatReportGenComponent,
    DrPatDrugsFormComponent,
    DrPatTestReferFormComponent,
    DrPatTestResultsFormComponent,
    DrPatReportComponent,
    DrPatHistoryComponent,
    DrPatientsQComponent,
    DrPatXrayResultsFormComponent,
    DrPatXrayReferFormComponent,
    ShortPatNamePipe
  ],
  imports: [
    CommonModule,
    FlexLayoutModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    MatModule,
    NgxSpinnerModule
  ],
  exports: [
    DrPatReportGenComponent,
    DrPatDrugsFormComponent,
    DrPatTestReferFormComponent,
    DrPatTestResultsFormComponent,
    DrPatReportComponent,
    DrPatHistoryComponent,
    DrPatientsQComponent,
    DrPatXrayResultsFormComponent,
    DrPatXrayReferFormComponent,
    ShortPatNamePipe
  ]
})
export class DrPatReportGenModule { }
