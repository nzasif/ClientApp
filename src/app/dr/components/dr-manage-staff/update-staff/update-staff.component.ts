import { Component, OnInit, Inject } from '@angular/core';
import { StaffRoles, StaffCreateModel, StaffUpdateModel, StaffViewModel } from 'src/app/dr/models/staff-manage-models';
import { FormGroup, FormControl, FormArray, Validators } from '@angular/forms';
import { StaffManageService } from 'src/app/dr/services/staff-manage.service';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { ActivatedRoute } from '@angular/router';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { validateDOB, validatePhoneNumber, invalidNumber } from 'src/app/auth/validators/auth-forms-validators';
import { Location } from '@angular/common';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-update-staff',
  templateUrl: './update-staff.component.html',
  styleUrls: ['./update-staff.component.scss']
})
export class UpdateStaffComponent implements OnInit {

  inProcess = false;

  constructor(
    private staffManager: StaffManageService,
    private dateTimeService: DateTimeService,
    private route: ActivatedRoute,
    private appResponse: AppService,
    public location: Location
  ) { }

  staffRoles = StaffRoles;

//#region form
  staffUpdateForm: FormGroup;

  get staffId() {
    return this.staffUpdateForm.get('staffId');
  }

  get staffUserId() {
    return this.staffUpdateForm.get('staffUserId');
  }

  get fullName() {
   return this.staffUpdateForm.get('fullName');
  }

  get userName() {
   return this.staffUpdateForm.get('userName');
  }

  get email() {
   return this.staffUpdateForm.get('email');
  }

  get phoneNumber() {
   return this.staffUpdateForm.get('phoneNumber');
  }

  get DOB() {
   return this.staffUpdateForm.get('DOB');
  }

  get gender() {
   return this.staffUpdateForm.get('gender');
  }

  get province() {
   return this.staffUpdateForm.get('province');
  }

  get city() {
   return this.staffUpdateForm.get('city');
  }

  get street() {
   return this.staffUpdateForm.get('street');
  }

  get password() {
   return this.staffUpdateForm.get('password');
  }

  get roles() {
   return this.staffUpdateForm.get('roles');
  }

  get staffSalary() {
   return this.staffUpdateForm.get('staffSalary');
  }
  //#endregion

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      if (p.has('staffId')) {
        this.initForm(this.staffManager.getStaff(p.get('staffId')));
      }
    });
  }

  updateStaff() {
    if (this.staffUpdateForm.invalid) {
      this.appResponse.showResponse('form data is not valid.', 'error', 5);
      this.staffUpdateForm.markAsDirty();
      return;
    }

    this.inProcess = true;

    const staff: StaffUpdateModel = {
      staffId: this.staffId.value,
      staffUserId: this.staffUserId.value,
      fullName: this.fullName.value,
      userName: this.userName.value,
      email: this.email.value,
      phoneNumber: this.phoneNumber.value,
      city: this.city.value,
      province: this.province.value,
      street: this.street.value,
      staffSalary: this.staffSalary.value,
      password: this.password.value,
      gender: this.gender.value,
      DOB: this.dateTimeService.formateCSDate(this.DOB.value),
      roles: this.staffRoles.filter(r => r.selected).map(r => r.name)
    };

    this.staffManager.updateStaff(staff).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      this.appResponse.showResponse('Updated successfully', 'success', 4);
    });
  }

  updateSelectedRoles(i) {
    this.staffRoles[i].selected = !this.staffRoles[i].selected;
  }

  private initForm(staff: StaffViewModel) {
    this.staffUpdateForm = new FormGroup({
      staffId: new FormControl(staff.staffId),
      staffUserId: new FormControl(staff.staffUserId),
      fullName: new FormControl(staff.fullName, {
        validators: [Validators.required, Validators.minLength(4)]
      }),
      userName: new FormControl(staff.userName, {
        validators: [Validators.required, Validators.minLength(4)]
      }),
      email: new FormControl(staff.email, {
        validators: [Validators.required, Validators.email]
      }),
      phoneNumber: new FormControl(staff.phoneNumber, {
        validators: [Validators.required, validatePhoneNumber]
      }),
      DOB: new FormControl(staff.DOB, {
        validators: [Validators.required, validateDOB]
      }),
      gender: new FormControl(staff.gender, {
        validators: [Validators.required]
      }),
      province: new FormControl(staff.province, {
        validators: [Validators.required]
      }),
      city: new FormControl(staff.city, {
        validators: [Validators.required]
      }),
      street: new FormControl(staff.street, {
        validators: [Validators.required, Validators.minLength(5)]
      }),
      password: new FormControl(staff.password, {
        validators: [Validators.required, Validators.minLength(4)]
      }),
      staffSalary: new FormControl(staff.staffSalary, {
        validators: [Validators.required, invalidNumber, Validators.min(0)]
      }),
    });

    staff.roles.forEach(r => {
      this.staffRoles.forEach(sr => {
        if (r === sr.name) {
          sr.selected = true;
        }
      });
    });
  }
}
