import { Component, OnInit, Inject, Input, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { validateDOB, validatePhoneNumber } from 'src/app/auth/validators/auth-forms-validators';
import { ProfileManageService } from 'src/app/shared/services/profile-manage.service';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { UserProfileUpdateModel, UserProfileViewModel } from 'src/app/shared/models/user-profile-models';
import { UserProfileStoreService } from 'src/app/shared/services/local-storage/user-profile-store.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-manage-profile',
  templateUrl: './manage-profile.component.html',
  styleUrls: ['./manage-profile.component.scss']
})
export class ManageProfileComponent implements OnInit {

  inProcess = false;

  constructor(
    private manageProfile: ProfileManageService,
    private dateTimeService: DateTimeService,
    private appResponse: AppService
  ) { }

  userProfile: UserProfileViewModel;

  @Input() set profile(profile: UserProfileViewModel) {
    (profile !== null) ? this.userProfile = profile : this.userProfile = null;
    if (this.userProfile !== null) {
      this.fullName.setValue(this.userProfile.fullName);
      this.gender.setValue(this.userProfile.gender);
      this.street.setValue(this.userProfile.street);
      this.city.setValue(this.userProfile.city);
      this.province.setValue(this.userProfile.province);

      const jsDate = this.dateTimeService.formateJsDate(this.userProfile.dob);
      this.DOB.setValue(this.userProfile.dob);
      //
      this.phoneNumber.setValue(this.userProfile.phoneNumber);
    }
  }

  @Output() updateCompleted = new EventEmitter();

  //#region profileForm
  updateProfileForm  = new FormGroup({
    fullName: new FormControl('', {
      validators: [Validators.required]
    }),

    phoneNumber: new FormControl('', {
      validators: [Validators.required, validatePhoneNumber]
    }),

    DOB: new FormControl('', {
      validators: [Validators.required, validateDOB]
    }),

    gender: new FormControl('', {
      validators: [Validators.required]
    }),

    street: new FormControl('', {
      validators: [Validators.required]
    }),

    city: new FormControl('', {
      validators: [Validators.required]
    }),

    province: new FormControl('', {
      validators: [Validators.required]
    })
  });

  get fullName() {
   return this.updateProfileForm.get('fullName');
  }

  get phoneNumber() {
   return this.updateProfileForm.get('phoneNumber');
  }

  get DOB() {
   return this.updateProfileForm.get('DOB');
  }

  get gender() {
   return this.updateProfileForm.get('gender');
  }

  get street() {
   return this.updateProfileForm.get('street');
  }

  get city() {
   return this.updateProfileForm.get('city');
  }

  get province() {
   return this.updateProfileForm.get('province');
  }
  //#endregion

  ngOnInit(): void {
  }

  updateProfile() {
    if (this.updateProfileForm.invalid) {
      this.appResponse.showResponse('Not valid data.', 'error', 4);
      return;
    }

    this.inProcess = true;

    this.manageProfile.updateProfile(this.createUpdateProfileModel()).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.appResponse.showResponse('updated', 'success', 3);
      this.updateCompleted.emit();
    });
  }

  private createUpdateProfileModel(): UserProfileUpdateModel {
    const dob = this.dateTimeService.formateCSDate(this.DOB.value).toString();

    return {
      fullName: this.fullName.value,
      dob,
      street: this.street.value,
      province: this.province.value,
      city: this.city.value,
      gender: this.gender.value,
      phoneNumber: this.phoneNumber.value
    };
  }
}
