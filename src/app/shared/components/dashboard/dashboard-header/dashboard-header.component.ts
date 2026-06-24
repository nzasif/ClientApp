import { Component, OnInit, Input } from '@angular/core';
import { IHeaderMenuType, INavLink } from '../../../Interfaces/dashboard-header-interfaces';
import { LoginService } from 'src/app/auth/services/login.service';
import { Router } from '@angular/router';
import { ProfileManageService } from 'src/app/shared/services/profile-manage.service';
import { UserProfileViewModel } from 'src/app/shared/models/user-profile-models';
import { authRoutes, roles } from 'src/app/auth/auth-constants';
import { IdentityStoreService } from 'src/app/auth/services/identity-store.service';
import { drRoutes } from 'src/app/dr/constants';
import { assistantRoutes } from 'src/app/dr/assistant/constants';
import { accountantRoutes } from 'src/app/dr/accountant/constants';
import { pharmacyRoutes } from 'src/app/dr/pharmacy/constants';
import { labStaffRoutes } from 'src/app/dr/lab-staff/constants';
import { xrayStaffRoutes } from 'src/app/dr/xray-staff/constants';
import { userRoutes } from 'src/app/user/constants';
import { MatDialog } from '@angular/material/dialog';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { AppService } from 'src/app/shared/services/app.service';
import { allStaffRoutes } from 'src/app/dr/all-staff/constants';

@Component({
  selector: 'app-dashboard-header',
  templateUrl: './dashboard-header.component.html',
  styleUrls: ['./dashboard-header.component.scss']
})
export class DashboardHeaderComponent implements OnInit {

  @Input() headerTitle;
  // general fro logged in and none logged in
  @Input() topNavLinks: INavLink[];
  // used only for logged in users
  @Input() headerMenu: IHeaderMenuType;

  isLoggedIn = false;
  userProfile: UserProfileViewModel = null;

  loginRoute = authRoutes.loginRoute;
  signupRoute = authRoutes.signupRoute;

  dashboardRoute = '';
  staffDashboardRoute = null;

  onLineStatus = false;

  constructor(
    private loginService: LoginService,
    private identityStore: IdentityStoreService,
    private manageProfile: ProfileManageService,
    private dialog: MatDialog,
    private appService: AppService
    ) { }

  ngOnInit(): void {
    setInterval(() => {
      if (navigator.onLine) {
        this.onLineStatus = true;
        console.log('online');
      } else {
        this.onLineStatus = false;
        console.log('offline');
      }
    }, 5000);

    this.menuSetup();

    this.loginService.loginSubject.subscribe(() => {
      this.menuSetup();
    });
  }

  logout() {
    this.loginService.logout();
    // this.isLoggedIn = false; in subject
    // this.menuSetup();
  }

  menuSetup() {
    if (this.loginService.isLoggedIn()) {
      this.isLoggedIn = true;
      this.manageProfile.getUserProfile().subscribe(res => {
        if (res.error !== null) {
          return;
        }

        this.userProfile = res.result.userProfile as UserProfileViewModel;

        const rs = this.identityStore.getUserRoles();

        if (rs.includes(roles.DrRole)) {
          this.dashboardRoute = drRoutes.drDashboard;
          return;
        }

        if (rs.includes(roles.StaffRole)) {
          this.staffDashboardRoute = allStaffRoutes.dashboardRoute;
          return;
        }

        if (rs.includes(roles.DrAssistantRole)) {
          this.dashboardRoute = assistantRoutes.assistDashboard;
          return;
        }

        if (rs.includes(roles.DrAccountantRole)) {
          this.dashboardRoute = accountantRoutes.dashboardRoute;
          return;
        }

        if (rs.includes(roles.DrPharmacyStaffRole)) {
          this.dashboardRoute = pharmacyRoutes.dashboard;
          return;
        }

        if (rs.includes(roles.DrLabStaffRole)) {
          // this the default dashboard route
          this.dashboardRoute = labStaffRoutes.manageLabTests;
          return;
        }

        if (rs.includes(roles.DrXrayStaffRole)) {
          this.dashboardRoute = xrayStaffRoutes.manageXrays;
          return;
        }

        if (rs.includes(roles.NormalUserRole)) {
          this.dashboardRoute = userRoutes.uDashboardRoute;
          return;
        }
      });
    }
  }

  clearLocalCache() {
    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.appService.clearAllCache();
      }
    });
  }
}
