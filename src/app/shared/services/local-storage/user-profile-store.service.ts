import { Injectable } from '@angular/core';
import { UserProfileViewModel } from '../../models/user-profile-models';

@Injectable({
  providedIn: 'root'
})
export class UserProfileStoreService {

  constructor() { }

  userProfileKey = 'userProfile';

  storeUserProfile(profile: UserProfileViewModel) {
    localStorage.setItem(this.userProfileKey, JSON.stringify(profile));
  }

  getUserProfile(): UserProfileViewModel | null {
    const profileJSON = localStorage.getItem(this.userProfileKey);

    return (profileJSON !== null ? JSON.parse(profileJSON) : null);
  }

  // on logout
  removeUserProfile() {
    localStorage.removeItem(this.userProfileKey);
  }

  removeAccount() {
    localStorage.clear();
  }
}
