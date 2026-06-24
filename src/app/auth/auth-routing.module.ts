import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { VerifyEmailComponent } from './verify-email/verify-email.component';
import { EmailVerifiedComponent } from './email-verified/email-verified.component';
import { EmailVarificationnFailedComponent } from './email-varificationn-failed/email-varificationn-failed.component';
import { authComponentPaths } from './auth-constants';
import { RegisterationConfirmedComponent } from './registeration-confirmed/registeration-confirmed.component';


const routes: Routes = [
  { path: authComponentPaths.login, component: LoginComponent },
  { path: 'confirmemail', component: VerifyEmailComponent },
  { path: authComponentPaths.signup, component: SignupComponent },
  { path: 'emailconfirmed', component: EmailVerifiedComponent },
  { path: 'emailvarificationfailed', component: EmailVarificationnFailedComponent },
  { path: authComponentPaths.regConfirmed, component: RegisterationConfirmedComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
