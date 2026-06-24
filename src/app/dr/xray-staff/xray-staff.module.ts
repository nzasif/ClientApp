import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubmitXrayResultComponent } from './components/submit-xray-result/submit-xray-result.component';
import { ManageXraysComponent } from './components/manage-xrays/manage-xrays.component';
import { FormsModule } from '@angular/forms';
import { MatModule } from 'src/app/mat/mat.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RouterModule } from '@angular/router';
import { xrayStaffComponentPaths } from './constants';
import { IdentityGuard } from 'src/app/auth/auth-guards/identity.guard';
import { PermissionsGuard } from 'src/app/auth/auth-guards/permissions.guard';
import { roles } from 'src/app/auth/auth-constants';
import { FlexLayoutModule } from '@angular/flex-layout';

const routes = [
  {
    path: xrayStaffComponentPaths.xrayStaffDashboard,
    component: DashboardComponent,
    canActivate: [IdentityGuard, PermissionsGuard],
    data: {role: roles.DrXrayStaffRole},
    children: [
      {path: xrayStaffComponentPaths.manageXrays, component: ManageXraysComponent},
      { path: '', component: ManageXraysComponent }
    ]
  }
];

@NgModule({
  declarations: [
    SubmitXrayResultComponent,
    ManageXraysComponent,
    DashboardComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
    FlexLayoutModule,
    MatModule,
    SharedModule
  ]
})
export class XrayStaffModule { }
