import { Component, OnInit } from '@angular/core';
import { UserProfileViewModel } from '../../models/user-profile-models';
import { UserProfileStoreService } from '../../services/local-storage/user-profile-store.service';
import { ProfileManageService } from '../../services/profile-manage.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { PasswordConfirmationDialogComponent } from '../../dialogs/password-confirmation-dialog/password-confirmation-dialog.component';

@Component({
  selector: 'app-view-profile',
  templateUrl: './view-profile.component.html',
  styleUrls: ['./view-profile.component.scss']
})
export class ViewProfileComponent implements OnInit {

  constructor(
    private userProfileStore: UserProfileStoreService,
    private profileManageService: ProfileManageService,
    private matDialog: MatDialog,
    private router: Router
    ) { }

  profile: UserProfileViewModel;
  msg: string;
  isEdit = false;

  ngOnInit(): void {
    this.profileManageService.getUserProfile().subscribe(v => {
      if (v.error !== null) {
        this.msg = v.error.message;
        this.profile = null;
        return;
      }

      this.profile = v.result.userProfile as UserProfileViewModel;
    });

    this.profileManageService.profileUpdateSubject.subscribe(() => {
      // TODO: call to profileManageService.getUserProfile()
      this.profile = this.userProfileStore.getUserProfile();
    });
  }

  removeAccount() {
      this.matDialog.open(PasswordConfirmationDialogComponent)
      .afterClosed().subscribe(r => {
        if (r === false) {
          console.log('remove Account canceled');
          return;
        }

        // here the result is password
        this.profileManageService.removeAccount(r).subscribe(res => {
          if (res.error !== null) {
            this.msg = res.error.message;
            return;
          }

          this.router.navigate(['']);
        });
      });
  }
}
