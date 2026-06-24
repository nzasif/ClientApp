import { Injectable } from '@angular/core';
import {
  UserProfileUpdateModel,
  UserProfileViewModel,
  ChangePasswordModel,
  ChangeEmailModel,
  ChangeUserNameModel
} from '../models/user-profile-models';
import { Observable, Subject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { IServerResponse } from '../interfaces/server-respose-interfaces';
import { authApiRoutes, apiRoutes } from '../server-constants/server-routes';
import { ServerApiService } from './server/server-api.service';
import { UserProfileStoreService } from './local-storage/user-profile-store.service';
import { nextTick } from 'process';

@Injectable({
  providedIn: 'root'
})
export class ProfileManageService {

  constructor(
    private api: ServerApiService,
    private userProfileStore: UserProfileStoreService
  ) { }

  profileUpdateSubject = new Subject();

  getUserProfile(): Observable<IServerResponse> {

    // first from localStorage;
    const userProfile = this.userProfileStore.getUserProfile();

    if (userProfile !== null) {
      console.log('user profile from local storage: ');
      return new Observable<IServerResponse>(sub => {
        sub.next({status: '200', error: null, result: {userProfile}});
      });
    }

    return this.api.doGet(apiRoutes.ProfileViewRoute, true)
      .pipe(
        tap((res) => {
          if (res.error !== null) {
            return;
          }

          this.userProfileStore.storeUserProfile(res.result.userProfile);
        })
      );
  }

  updateProfile(profile: UserProfileUpdateModel): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.ProfileUpdateRoute, profile, true)
      .pipe(
        tap((res) => {
          if (res.error !== null) {
            return;
          }
          this.updateProfileAtLocalStore(profile, res.result.updateDate);
          this.profileUpdateSubject.next();
        })
      );
  }

  updateUserName(changeUserNameModel: ChangeUserNameModel): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.ChangeUserNameRoute, changeUserNameModel, true)
      .pipe(
        tap((res) => {
          if (res.error !== null) {
            return;
          }

          this.updateUserNameAtLocalStore(changeUserNameModel.newUserName, res.result.upadateDate);
          this.profileUpdateSubject.next();

        })
      );
  }

  updateEmail(changeEmailModel: ChangeEmailModel ): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.ChangeEmailRoute, changeEmailModel, true)
      .pipe(
        tap((res) => {
          if (res.error !== null) {
            return;
          }

          this.updateEmailAtLocalStore(changeEmailModel.newEmail, res.result.upadateDate);
          this.profileUpdateSubject.next();

        })
      );
  }

  updatePassword(changePasswordModel: ChangePasswordModel): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.ChangePasswordRoute, changePasswordModel, true);
  }

  setProfilePic(img: File) {
    const formData = new FormData();

    formData.append('profilePic', img, img.name);

    return this.api.doFileUpload(apiRoutes.SetProfilePicRoute, formData, true)
      .pipe(
        tap(res => {
          if (res.error !== null) {
            return;
          }
          this.updateProfilePicUriAtLocalStore(res.result.profilePicUri, res.result.updateDate);
          this.profileUpdateSubject.next();

        })
      );
  }

  private updateProfileAtLocalStore(profile: UserProfileUpdateModel, updateDate: string) {
    const userProfileView: UserProfileViewModel = this.userProfileStore.getUserProfile();

    if (userProfileView == null) {
      return;
    }

    userProfileView.city = profile.city;
    userProfileView.province = profile.province;
    userProfileView.street = profile.street;
    userProfileView.fullName = profile.fullName;
    userProfileView.gender = profile.gender;
    userProfileView.dob = profile.dob;
    userProfileView.phoneNumber = profile.phoneNumber;
    userProfileView.updateDate = updateDate;

    this.userProfileStore.storeUserProfile(userProfileView);
  }

  private updateEmailAtLocalStore(newEmail: string, updateDate: string) {
    const userProfileView: UserProfileViewModel = this.userProfileStore.getUserProfile();

    if (userProfileView == null) {
      return;
    }
    userProfileView.email = newEmail;
    userProfileView.updateDate = updateDate;

    this.userProfileStore.storeUserProfile(userProfileView);
  }

  private updateUserNameAtLocalStore(newUserName: string, updateDate: string) {
    const userProfileView: UserProfileViewModel = this.userProfileStore.getUserProfile();

    if (userProfileView == null) {
      return;
    }

    userProfileView.userName = newUserName;
    userProfileView.updateDate = updateDate;

    this.userProfileStore.storeUserProfile(userProfileView);
  }

  private updateProfilePicUriAtLocalStore(profilePicUri: string, updateDate: string) {
    const userProfileView: UserProfileViewModel = this.userProfileStore.getUserProfile();

    if (userProfileView == null) {
      return;
    }

    userProfileView.profilePicUri = profilePicUri;
    userProfileView.updateDate = updateDate;

    this.userProfileStore.storeUserProfile(userProfileView);
  }

  removeAccount(password: string) {
    console.log(password);
    // todo: creating a mat dialog to get password from user
    // and then call to server, if successfull then remove
    // account related data from localStorage and redirect
    // user to home page/component
    return this.api.doPost(apiRoutes.RemoveAccountRoute, {password}, true)
    .pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        this.userProfileStore.removeAccount();
      })
    );
  }

  // on logout
  removeUserProfile() {
    this.userProfileStore.removeUserProfile();
  }
}
