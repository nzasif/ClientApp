import { Component, OnInit } from '@angular/core';
import { StaffViewModel } from '../../models/staff-manage-models';
import { StaffManageService } from '../../services/staff-manage.service';
import { MatDialog } from '@angular/material/dialog';
import { CreateStaffComponent } from './create-staff/create-staff.component';
import { drRoutes } from '../../constants';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-staff-list',
  templateUrl: './staff-list.component.html',
  styleUrls: ['./staff-list.component.scss']
})
export class StaffListComponent implements OnInit {

  constructor(
    private staffService: StaffManageService,
    private matDialog: MatDialog,
    private appResponse: AppService,
  ) { }

  allStaff: StaffViewModel[];
  allStaffCopy: StaffViewModel[];

  staffDetailRoute = drRoutes.staffDetail;
  staffUpdateRoute = drRoutes.staffUpdate;
  staffCreateRoute = drRoutes.staffCreate;

  ngOnInit(): void {
    this.populateList();
  }

  filterStaffList(staffName: string) {
    if (staffName !== '') {
      this.allStaff = this.allStaffCopy.filter(st =>
        st.fullName.toLocaleLowerCase().includes(staffName.toLocaleLowerCase()));

      return;
    }

    this.allStaff = this.allStaffCopy;
  }

  removeStaff(id) {
    this.matDialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r === false) {
        console.log('remove staff canceled');
        return;
      }

      this.staffService.remvoveStaff(id).subscribe(res => {
        if (res.error !== null) {
          if (res.error.type !== '404') {
            // will be removed at localstorage
            this.allStaffCopy = this.allStaffCopy.filter(s => s.staffId !== id);
            this.allStaff = this.allStaffCopy;

            return;
          }
          this.appResponse.showResponse(res.error.message, 'error', 5);
        }

        this.allStaffCopy = this.allStaffCopy.filter(s => s.staffId !== id);
        this.allStaff = this.allStaffCopy;
      });
    });
  }

  clearLocalStorage() {
  }

  private populateList(selectedStaffId: string = '') {
    this.staffService.getAllStaff().subscribe(res => {
      if (res.error !== null) {
        //
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.allStaff = res.result.allStaff as StaffViewModel[];
      this.allStaffCopy = this.allStaff; // for filteration....
    });
  }
}
