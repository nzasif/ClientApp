import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { LoginService } from '../services/login.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { errorTypes } from 'src/app/shared/server-constants/error-types';
import { authApiRoutes } from 'src/app/shared/server-constants/server-routes';
import { Router } from '@angular/router';
import { AppService } from 'src/app/shared/services/app.service';
import { authRoutes } from '../auth-constants';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  signupRoute = authRoutes.signupRoute;

  inProcess = false;

  constructor(
    private loginService: LoginService,
    private router: Router,
    private appResponse: AppService
    ) { }

  loginForm = new FormGroup({
    userName: new FormControl(['']),
    password: new FormControl([''])
  });

  get userName() {
    return this.loginForm.get('userName');
  }

  get password() {
    return this.loginForm.get('password');
  }

  ngOnInit(): void {
  }

  login() {
    this.inProcess = true;

    if (this.loginForm.invalid) {
      this.appResponse.showResponse('Plz fix the validation errors', 'error', 5);
      this.inProcess = false;
      return;
    }

    this.loginService.login(this.userName.value, this.password.value)
      .subscribe(v => {

        this.inProcess = false;

        if (v.error !== null) {
          if (v.error.type === errorTypes.UnVerifiedEmail) {
            console.log(v);
            // only in development...
            // in productin link will be send through email only..
            this.router.navigate(['/confirmemail', {userId: v.result.userId, code: v.result?.code}]);
            ///////
            return;
          }
          this.appResponse.showResponse(v.error.message, 'error', 5);
      }
    });
  }
}
