import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ViewPaymentsComponent } from './components/view-payments/view-payments.component';
import { RouterModule, Routes } from '@angular/router';
import { FlexLayoutModule } from '@angular/flex-layout';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatModule } from 'src/app/mat/mat.module';
import { IdentityGuard } from 'src/app/auth/auth-guards/identity.guard';
import { PermissionsGuard } from 'src/app/auth/auth-guards/permissions.guard';
import { roles } from 'src/app/auth/auth-constants';
import { ConfirmPaymentComponent } from './components/confirm-payment/confirm-payment.component';
import { accountantComponentsPaths } from './constants';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  {
    path: accountantComponentsPaths.dashboard,
    component: DashboardComponent,
    canActivate: [IdentityGuard, PermissionsGuard],
    data: {role: roles.DrAccountantRole},
    children: [
      {path: accountantComponentsPaths.viewPayments, component: ViewPaymentsComponent},
    ]
  }
];

@NgModule({
  declarations: [DashboardComponent, ViewPaymentsComponent, ConfirmPaymentComponent],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    FormsModule,
    FlexLayoutModule,
    SharedModule,
    MatModule
  ]
})
export class AccountantModule { }
