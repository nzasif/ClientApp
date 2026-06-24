import { Component, OnInit, Input } from '@angular/core';
import { ProfileManageService } from 'src/app/shared/services/profile-manage.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ChangePasswordModel } from 'src/app/shared/models/user-profile-models';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {

  inProcess = false;

  constructor(
    private profileManageService: ProfileManageService,
    private appResponse: AppService
  ) { }

  updatePasswordForm = new FormGroup({
    newPassword: new FormControl('', {
      validators: [Validators.required]
    }),
    oldPassword: new FormControl('', {
      validators: [Validators.required]
    }),
  });

  get newPassword() {
   return this.updatePasswordForm.get('newPassword');
  }

  get oldPassword() {
   return this.updatePasswordForm.get('oldPassword');
  }

  ngOnInit(): void {
  }

  updatePassword() {
    if (this.updatePasswordForm.invalid) {
      this.appResponse.showResponse('not valid form', 'error', 5);
      return;
    }

    const passwordChangeModel: ChangePasswordModel = {
      newPassword: this.newPassword.value,
      oldPassword: this.oldPassword.value
    };

    this.inProcess = true;

    this.profileManageService.updatePassword(passwordChangeModel).subscribe(res => {
      this.inProcess = false;
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.appResponse.showResponse('successfully updated', 'success', 5);
    });
  }
}
