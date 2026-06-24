import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ChangeEmailModel } from 'src/app/shared/models/user-profile-models';
import { ProfileManageService } from 'src/app/shared/services/profile-manage.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-change-email',
  templateUrl: './change-email.component.html',
  styleUrls: ['./change-email.component.scss']
})
export class ChangeEmailComponent implements OnInit {

  inProcess = false;

  constructor(
    private profileManageService: ProfileManageService,
    private appResponse: AppService
  ) { }

  // to show old email in input-box
  @Input() set email(oldEmail) {
    this.newEmail.setValue((oldEmail !== null) ? oldEmail : '');
  }

  //#region  email form
  updateEmailForm = new FormGroup({
    newEmail: new FormControl('', {
      validators: [Validators.required]
    }),
    password: new FormControl('', {
      validators: [Validators.required]
    }),
  });

  get newEmail() {
   return this.updateEmailForm.get('newEmail');
  }

  get password() {
   return this.updateEmailForm.get('password');
  }
//#endregion

  ngOnInit(): void {
  }

  updateEmail() {
    if (this.updateEmailForm.invalid) {
      this.appResponse.showResponse('not valid email', 'error', 5);
    }

    this.inProcess = true;

    const emailChangeModel: ChangeEmailModel = {
      newEmail: this.newEmail.value,
      password: this.password.value
    };

    this.profileManageService.updateEmail(emailChangeModel).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.appResponse.showResponse('updated', 'error', 3);
    });
  }

}
