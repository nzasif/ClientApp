import { Injectable } from '@angular/core';
import { UserProfileViewModel } from '../../shared/models/user-profile-models';
import { UserClaimsModel } from '../models/user-claims-model';

@Injectable({
  providedIn: 'root'
})
export class IdentityStoreService {

  constructor() { }

  userClaimsKey = 'userClaimsKey';
  tokenKey = 'token';

  storeUserClaims(user: UserClaimsModel) {
    localStorage.setItem(this.userClaimsKey, JSON.stringify(user));
  }

  getUserClaims(): UserClaimsModel {
    const u = localStorage.getItem(this.userClaimsKey);

    if (u !== null) {
      return JSON.parse(u);
    }

    return null;
  }

  getUserRoles(): string[] {
    const u = this.getUserClaims();

    if (u !== null) {
      return u.roles;
    }
    return null;
  }

  getUserId(): string {
    const u = this.getUserClaims();

    if (u !== null) {
      return u.userId;
    }

    return null;
  }

  getDrId(): string {
    const u = this.getUserClaims();

    if (u !== null) {
      return u.drId;
    }

    return null;
  }

  getStaffId(): string {
    const u = this.getUserClaims();

    if (u !== null) {
      return u.staffId;
    }

    return null;
  }

  getStaffDrUserId(): string {
    const u = this.getUserClaims();

    if (u !== null) {
      return u.staffDrUserId;
    }

    return null;
  }

  storeToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string {
    return localStorage.getItem(this.tokenKey);
  }

  removeUser() {
    localStorage.removeItem(this.userClaimsKey);
    localStorage.removeItem(this.tokenKey);
  }
}
