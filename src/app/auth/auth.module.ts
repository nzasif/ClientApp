import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FlexLayoutModule } from '@angular/flex-layout';
import { HttpClientModule } from '@angular/common/http';

import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { MatModule } from '../mat/mat.module';
import { VerifyEmailComponent } from './verify-email/verify-email.component';
import { EmailVerifiedComponent } from './email-verified/email-verified.component';
import { EmailVarificationnFailedComponent } from './email-varificationn-failed/email-varificationn-failed.component';
import { RegisterationConfirmedComponent } from './registeration-confirmed/registeration-confirmed.component';

@NgModule({
  declarations: [
    LoginComponent,
    SignupComponent,
    VerifyEmailComponent,
    EmailVerifiedComponent,
    EmailVarificationnFailedComponent,
    RegisterationConfirmedComponent,
    ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FlexLayoutModule,
    MatModule,
    AuthRoutingModule,
    HttpClientModule
  ]
})
export class AuthModule { }
