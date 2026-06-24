import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManageLabTestsComponent } from './components/manage-lab-tests/manage-lab-tests.component';
import { SubmitTestResultComponent } from './components/submit-test-result/submit-test-result.component';
import { MatModule } from 'src/app/mat/mat.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RouterModule } from '@angular/router';
import { labStaffComponentPaths } from './constants';
import { IdentityGuard } from 'src/app/auth/auth-guards/identity.guard';
import { PermissionsGuard } from 'src/app/auth/auth-guards/permissions.guard';
import { roles } from 'src/app/auth/auth-constants';
import { FlexLayoutModule } from '@angular/flex-layout';

const routes = [
  {
    path: labStaffComponentPaths.labStaffDashboard,
    component: DashboardComponent,
    canActivate: [IdentityGuard, PermissionsGuard],
    data: {role: roles.DrLabStaffRole},
    children: [
      {path: labStaffComponentPaths.manageLabTests, component: ManageLabTestsComponent},
      {path: '', component: ManageLabTestsComponent}
    ],
  }
];

@NgModule({
  declarations: [
  ManageLabTestsComponent,
  SubmitTestResultComponent,
  DashboardComponent],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    FlexLayoutModule,
    FormsModule,
    SharedModule,
    MatModule
  ]
})
export class LabStaffModule { }
