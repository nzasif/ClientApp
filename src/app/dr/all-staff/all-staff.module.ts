import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatModule } from 'src/app/mat/mat.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { IdentityGuard } from 'src/app/auth/auth-guards/identity.guard';
import { PermissionsGuard } from 'src/app/auth/auth-guards/permissions.guard';
import { roles } from 'src/app/auth/auth-constants';
import { allStaffComponentPaths } from './constants';

const routes: Routes = [
  {
    path: allStaffComponentPaths.dashboard,
    component: DashboardComponent,
    canActivate: [IdentityGuard, PermissionsGuard],
    data: {role: roles.StaffRole}
  }
];

@NgModule({
  declarations: [
    DashboardComponent,
  ],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    FlexLayoutModule,
    SharedModule,
    MatModule
  ]
})
export class AllStaffModule { }
