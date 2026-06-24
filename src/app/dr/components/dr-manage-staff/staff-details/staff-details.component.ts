import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { StaffViewModel, StaffUpdateModel, StaffRoles } from '../../../models/staff-manage-models';
import { FormGroup, FormControl } from '@angular/forms';
import { StaffManageService } from '../../../services/staff-manage.service';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CreateStaffComponent } from '../create-staff/create-staff.component';
import { ImageSelectorComponent } from 'src/app/shared/dialogs/image-selector/image-selector.component';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { UpdateStaffComponent } from '../update-staff/update-staff.component';
import { ActivatedRoute } from '@angular/router';
import { AppService } from 'src/app/shared/services/app.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-staff-details',
  templateUrl: './staff-details.component.html',
  styleUrls: ['./staff-details.component.scss']
})
export class StaffDetailsComponent implements OnInit {

  constructor(
    private staffService: StaffManageService,
    private matDialog: MatDialog,
    private route: ActivatedRoute,
    private appResponse: AppService,
    public location: Location
    ) { }

  staffViewModel: StaffViewModel = null;
  profilePic: File;

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      if (p.has('staffId')) {
        this.staffViewModel = this.staffService.getStaff(p.get('staffId'));
      }
    });
  }

  setProfilePic() {
    this.matDialog.open(ImageSelectorComponent).afterClosed()
    .subscribe(result => {
      if (result !== null && result !== undefined) {
        // then it is an image
        const img: File = result;
        this.staffService.setStaffProfilePic(img, this.staffViewModel.staffUserId).subscribe(res => {
          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }

          this.staffViewModel.profilePicUri = res.result.profilePicUri;
          this.staffViewModel.updateDate = res.result.updateDate;
        });
      }
    });
  }
}
