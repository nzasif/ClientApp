import { Injectable } from '@angular/core';
import { AuthApiService } from './auth-api/auth-api.service';
import { Router } from '@angular/router';
import { LoginModel } from '../models/login-model';
import { IdentityStoreService } from './identity-store.service';
import { tap } from 'rxjs/operators';
import { authApiRoutes } from 'src/app/shared/server-constants/server-routes';
import { roles, authRoutes } from '../auth-constants';
import { drRoutes } from 'src/app/dr/constants';
import { ProfileManageService } from 'src/app/shared/services/profile-manage.service';
import { DrDetailService } from 'src/app/dr/services/dr-info/dr-detail.service';
import { userRoutes } from 'src/app/user/constants';
import { UserClaimsModel } from '../models/user-claims-model';
import { allStaffRoutes } from 'src/app/dr/all-staff/constants';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { Subject } from 'rxjs';
import { AppService } from 'src/app/shared/services/app.service';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(
    private authApiService: AuthApiService,
    private router: Router,
    private identityStore: IdentityStoreService,
    private profileManageService: ProfileManageService,
    private appService: AppService,
    private drInfo: DrDetailService,
    private hubService: HubService
    ) { }

  loginSubject = new Subject();
  loginRoute = authRoutes.loginRoute;

  redirectUrl: string = null;

  login(username: string, password: string) {
    const userLogins: LoginModel = {
      UserName: username,
      Password: password
    };

    return this.authApiService.doAuthPost(authApiRoutes.SigninRoute, userLogins)
      .pipe(
        tap(res => {
          if (res.error !== null ) {
            return;
          }
          // store both usercliams and token
          // using identityStore service
          // and reutrn redirectUrl based on user role
          const url = this.storeTokenUserClaims(res.result.token);

          this.loginSubject.next();

          if (this.redirectUrl !== null) {
            this.router.navigateByUrl(this.redirectUrl);
            return;
          }

          this.router.navigate([url]);
        }),
      );
  }

  logout() {
    // this method remove any thing about user e.g. token userclaims
    this.identityStore.removeUser();
    this.profileManageService.removeUserProfile();
    this.drInfo.removeDrInfo();
    this.appService.clearAllCache();
    this.loginSubject.next();
    this.router.navigate([this.loginRoute]);
  }

  isLoggedIn(): boolean {
    if (this.identityStore.getToken() !== null) {
      return true;
    }
    return false;
  }

  isInRole(role: string): boolean {
    const userRoles = this.identityStore.getUserRoles();

    return userRoles.includes(role);
  }

  private storeTokenUserClaims(token): string {
    // first store encrypted token
    this.identityStore.storeToken(token);

    // now split, convert to obj, and retrive user-claims
    const splittedToken = token.split('.');
    const payloadObj = JSON.parse(window.atob(splittedToken[1]));

    const userClaims: UserClaimsModel = {
      userId: payloadObj.userId,
      roles: payloadObj.role,
    };

    if (userClaims.roles.includes(roles.DrRole)) {
      userClaims.drId = payloadObj.drId;

      // as from server dr has only DR role,
      // but on client he should access
      // pharmacy, assistant etc. sections
      // for this here all other staff roles are added

      userClaims.roles.push(roles.StaffRole);
      userClaims.roles.push(roles.DrPharmacyStaffRole);
      userClaims.roles.push(roles.DrAssistantRole);
      userClaims.roles.push(roles.DrAccountantRole);
      userClaims.roles.push(roles.DrLabStaffRole);
      userClaims.roles.push(roles.DrXrayStaffRole);

      // not added as dr don't need to visit these sections
      //
      // userClaims.roles.push(roles.DrLabStaffRole);
      // userClaims.roles.push(roles.DrXrayStaffRole);
      this.identityStore.storeUserClaims(userClaims);
      return drRoutes.drDashboard;
    }

    if (userClaims.roles.includes(roles.StaffRole)) {
      // then this is staff role;
      userClaims.staffId = payloadObj.staffId;
      // claim name is DrId instead of StaffDrId
      userClaims.staffDrId = payloadObj.DrId;
      userClaims.staffDrUserId = payloadObj.staffDrUserId;

      this.identityStore.storeUserClaims(userClaims);

      return allStaffRoutes.dashboardRoute;
    }

    if (userClaims.roles.includes(roles.NormalUserRole)) {
      this.identityStore.storeUserClaims(userClaims);
      return userRoutes.uDashboardRoute;
    }

    return '';
  }
}
