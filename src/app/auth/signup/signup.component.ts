import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { SignupService } from '../services/signup.service';
import { SignupModel } from '../models/signup-model';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { errorTypes } from 'src/app/shared/server-constants/error-types';
import { Router } from '@angular/router';
import { authRoutes } from '../auth-constants';
import { AppService } from 'src/app/shared/services/app.service';
import { validatePhoneNumber, validateDOB } from '../validators/auth-forms-validators';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {

  inProcess = false;

  loginRoute = authRoutes.loginRoute;
  regConfirmedRoute = authRoutes.regConfirmedRoute;

  constructor(
    private sigupService: SignupService,
    private router: Router,
    private dateTimeService: DateTimeService,
    private appResponse: AppService
  ) { }

  //#region signup form
  signupForm = new FormGroup({
    fullName: new FormControl('', [Validators.required]),
    userName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    city: new FormControl('', [Validators.required]),
    province: new FormControl('', [Validators.required]),
    street: new FormControl('', {
      validators: [Validators.required, Validators.minLength(5)]
    }),
    phoneNumber: new FormControl('', {
      validators: [Validators.required, validatePhoneNumber]
    }),
    DOB: new FormControl(new Date(), {
      validators: [Validators.required, validateDOB]
    }),
    gender: new FormControl('male', [Validators.required]),
    password: new FormControl('', {
      validators: [Validators.required, Validators.minLength(4)]
    }),
    role: new FormControl('NORMALUSER', [Validators.required])
  });

  get fullName() {
    return this.signupForm.get('fullName');
  }

  get userName() {
    return this.signupForm.get('userName');
  }

  get email() {
    return this.signupForm.get('email');
  }

  get city() {
    return this.signupForm.get('city');
  }

  get province() {
    return this.signupForm.get('province');
  }

  get street() {
    return this.signupForm.get('street');
  }

  get phoneNumber() {
    return this.signupForm.get('phoneNumber');
  }

  get DOB() {
    return this.signupForm.get('DOB');
  }

  get role() {
    return this.signupForm.get('role');
  }

  get password() {
    return this.signupForm.get('password');
  }

  get gender() {
    return this.signupForm.get('gender');
  }
  //#endregion

  ngOnInit(): void {
  }

  signup() {
    this.inProcess = true;
    if (this.signupForm.invalid) {
      this.appResponse.showResponse('Some data are not valid', 'error', 5);
      this.inProcess = false;
      return;
    }

    if (this.role.value === 'DR') {
      const age = new Date().getFullYear() - (this.DOB.value as Date).getFullYear();

      if (age < 18) {
        this.appResponse.showResponse('As a Dr. age must be 18+', 'error', 5);
        this.inProcess = false;
        return;
      }
    }

    const date = this.dateTimeService.formateCSDate(this.DOB.value);

    const userData: SignupModel = {
      userName: this.userName.value,
      fullName: this.fullName.value,
      phoneNumber: this.phoneNumber.value,
      email: this.email.value,
      DOB: date,
      gender: this.gender.value,
      city: this.city.value,
      province: this.province.value,
      street: this.street.value,
      role: this.role.value,
      password: this.password.value
    };

    this.sigupService.signupUser(userData).subscribe(v => {
      this.inProcess = false;
      if (v.error !== null) {
        if (v.error.type === errorTypes.UnVerifiedEmail) {
          this.router.navigate(['/confirmemail'], {
            queryParams: {
              userId: v.result.userId,
              code: v.result?.code
            }
          });
          return;
        }

        this.appResponse.showResponse(v.error.message, 'error', 5);
        return;
      }

      // reg confirmed
      this.router.navigate([this.regConfirmedRoute]);
    });
  }
}
