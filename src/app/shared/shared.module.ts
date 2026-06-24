import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatModule } from '../mat/mat.module';
import { DashboardHeaderComponent } from './components/dashboard/dashboard-header/dashboard-header.component';
import { DashboardNavComponent } from './components/dashboard/dashboard-nav/dashboard-nav.component';
import { ErrorDialogComponent } from './dialogs/error-dialog/error-dialog.component';
import { SnackBarComponent } from './dialogs/snack-bar/snack-bar.component';
import { ImageSelectorComponent } from './dialogs/image-selector/image-selector.component';
import { ViewProfileComponent } from './components/user-profile/view-profile.component';
import { ManageProfileComponent } from './components/user-profile/manage-profile/manage-profile.component';
import { SetProfilePicComponent } from './components/user-profile/manage-profile/set-profile-pic/set-profile-pic.component';
import { ChangePasswordComponent } from './components/user-profile/manage-profile/change-password/change-password.component';
import { ChangeUserNameComponent } from './components/user-profile/manage-profile/change-user-name/change-user-name.component';
import { ChangeEmailComponent } from './components/user-profile/manage-profile/change-email/change-email.component';
import { YesNoDialogComponent } from './dialogs/yes-no-dialog/yes-no-dialog.component';
import { PasswordConfirmationDialogComponent } from './dialogs/password-confirmation-dialog/password-confirmation-dialog.component';
import { ResponseDialogComponent } from './dialogs/response-dialog/response-dialog.component';
import { ResetLocalStorageComponent } from './components/reset-local-storage/reset-local-storage.component';
import { LoadingComponent } from './components/loading/loading.component';
import { EmptyResultComponent } from './components/empty-result/empty-result.component';
import { HelpComponent } from './components/help/help.component';
import { NgxSpinnerModule } from 'ngx-spinner';

@NgModule({
  declarations: [
    DashboardHeaderComponent,
    DashboardNavComponent,
    ErrorDialogComponent,
    SnackBarComponent,
    ImageSelectorComponent,
    ManageProfileComponent,
    SetProfilePicComponent,
    ChangePasswordComponent,
    ChangeUserNameComponent,
    ChangeEmailComponent,
    ViewProfileComponent,
    YesNoDialogComponent,
    ResponseDialogComponent,
    PasswordConfirmationDialogComponent,
    ResetLocalStorageComponent,
    LoadingComponent,
    EmptyResultComponent,
    HelpComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    FlexLayoutModule,
    MatModule,
    NgxSpinnerModule
  ],
  exports: [
    DashboardHeaderComponent,
    DashboardNavComponent,
    ImageSelectorComponent,
    ManageProfileComponent,
    SetProfilePicComponent,
    ChangePasswordComponent,
    ChangeUserNameComponent,
    ChangeEmailComponent,
    ViewProfileComponent,
    YesNoDialogComponent,
    ResponseDialogComponent,
    PasswordConfirmationDialogComponent,
    LoadingComponent,
    EmptyResultComponent,
    HelpComponent
  ]
})
export class SharedModule { }
