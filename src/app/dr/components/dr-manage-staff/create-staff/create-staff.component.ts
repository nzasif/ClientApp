import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { StaffViewModel, StaffCreateModel, StaffRoles } from '../../../models/staff-manage-models';
import { StaffManageService } from '../../../services/staff-manage.service';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { Location } from '@angular/common';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-create-staff',
  templateUrl: './create-staff.component.html',
  styleUrls: ['./create-staff.component.scss']
})
export class CreateStaffComponent implements OnInit {

  constructor(
    private staffManager: StaffManageService,
    private dateFormatService: DateTimeService,
    private appResponse: AppService,
    public location: Location
  ) { }

  staffRoles;
  msg;

//#region form
  staffCreateForm = new FormGroup({
    fullName: new FormControl('', {}),
    userName: new FormControl('', {}),
    email: new FormControl('', {}),
    phoneNumber: new FormControl('', {}),
    DOB: new FormControl('', {}),
    gender: new FormControl('', {}),
    province: new FormControl('', {}),
    city: new FormControl('', {}),
    street: new FormControl('', {}),
    password: new FormControl('', {}),
    staffSalary: new FormControl('', {}),
  });

  get fullName() {
   return this.staffCreateForm.get('fullName');
  }

  get userName() {
   return this.staffCreateForm.get('userName');
  }

  get email() {
   return this.staffCreateForm.get('email');
  }

  get phoneNumber() {
   return this.staffCreateForm.get('phoneNumber');
  }

  get DOB() {
   return this.staffCreateForm.get('DOB');
  }

  get gender() {
   return this.staffCreateForm.get('gender');
  }

  get province() {
   return this.staffCreateForm.get('province');
  }

  get city() {
   return this.staffCreateForm.get('city');
  }

  get street() {
   return this.staffCreateForm.get('street');
  }

  get password() {
   return this.staffCreateForm.get('password');
  }

  get staffSalary() {
   return this.staffCreateForm.get('staffSalary');
  }
  //#endregion

  ngOnInit(): void {
    StaffRoles.forEach(r => r.selected = false);
    this.staffRoles = StaffRoles;
  }

  createStaff() {
    const staff: StaffCreateModel = {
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
      DOB: this.dateFormatService.formateCSDate(this.DOB.value),
      roles: this.staffRoles.filter(r => r.selected).map(r => r.name)
    };

    if (staff.roles.length === 0) {
      this.appResponse.showResponse('Atleast one role must be given to the staff', 'error', 4);
      return;
    }

    this.staffManager.addStaff(staff).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 10);
        return;
      }
      this.appResponse.showResponse('successfully added', 'success', 10);
    });
  }

  updateSelectedRoles(i) {
    this.staffRoles[i].selected = !this.staffRoles[i].selected;
  }
}
