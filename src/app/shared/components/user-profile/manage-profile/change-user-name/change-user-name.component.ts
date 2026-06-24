import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ChangeUserNameModel } from 'src/app/shared/models/user-profile-models';
import { ProfileManageService } from 'src/app/shared/services/profile-manage.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-change-user-name',
  templateUrl: './change-user-name.component.html',
  styleUrls: ['./change-user-name.component.scss']
})
export class ChangeUserNameComponent implements OnInit {

  inProcess = false;

  constructor(
    private profileManageService: ProfileManageService,
    private appResponse: AppService
  ) { }

  @Input() set userName(userName) {
    this.newUserName.setValue((userName !== null ? userName : ''));
  }

  //#region  updateUserName Form
  updateUserNameForm = new FormGroup({
    newUserName: new FormControl('', {
      validators: [Validators.required]
    }),
    password: new FormControl('', {
      validators: [Validators.required]
    }),
  });

  get newUserName() {
   return this.updateUserNameForm.get('newUserName');
  }

  get password() {
   return this.updateUserNameForm.get('password');
  }
//#endregion

  ngOnInit(): void {
    this.newUserName.setValue(this.userName);
  }

  updateUserName() {
    if (this.updateUserNameForm.invalid) {
      this.appResponse.showResponse('invalid data.', 'error', 3);
      return;
    }

    const userNameChangeModel: ChangeUserNameModel = {
      newUserName: this.newUserName.value,
      password: this.password.value
    };

    this.inProcess = true;

    this.profileManageService.updateUserName(userNameChangeModel).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.appResponse.showResponse('updated..', 'success', 3);
    });
  }
}
