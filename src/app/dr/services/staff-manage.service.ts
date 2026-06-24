import { Injectable } from '@angular/core';
import { StaffViewModel, StaffCreateModel, StaffUpdateModel } from '../models/staff-manage-models';
import { DrStaffStoreService } from './dr-local-storage/dr-staff-store.service';
import { Observable } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { tap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class StaffManageService {
  constructor(
    private staffStore: DrStaffStoreService,
    private api: ServerApiService
  ) { }

  getAllStaff(): Observable<IServerResponse> {
    // first check in localStorage
    let staffArray = this.staffStore.getStaffArray();

    if (staffArray !== null && !navigator.onLine) {
      const response: IServerResponse = {
        status: '200', error: null, result: { allStaff: staffArray }
      };

      return new Observable<IServerResponse>(sub => {
        sub.next(response);
        sub.complete();
      });
    }

    // if not found at local storage then retriev from server
    return this.api.doGet(apiRoutes.ViewAllStaffDetailsRoute, true)
    .pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        staffArray = res.result.allStaff as StaffViewModel[];
        if (staffArray.length > 0) {
          this.staffStore.storeStaffArray(staffArray);
        }
      }),
      map(res => {
        if (res.error !== null) {
          return {status: 'net error', error: null, result: {allStaff: staffArray}};
        }
        return res;
      })
    );
  }

  getStaff(staffId: string): StaffViewModel {
    return this.staffStore.getStaffArray().find(staff => staff.staffId === staffId);
  }

  addStaff(staff: StaffCreateModel): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.AddDrStaffRoute, staff, true)
    .pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        this.addStaffToStaffStore(
          staff,
          res.result.userId,
          res.result.staffId,
          res.result.regDate
          );
      })
    );
  }

  updateStaff(staff: StaffUpdateModel): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.UpdateStaffDataRoute, staff, true)
    .pipe(
      tap(res => {
        if (res.error !== null) {
          return ;
        }

        // if update successed then update at localStorage
        this.updateStaffAtStaffStore(staff, res.result.updateDate);
      })
    );
  }

  setStaffProfilePic(img: File, staffUserId: string) {
    const formData = new FormData();

    formData.append('staffUserId', staffUserId);
    formData.append('profilePic', img, img.name);

    return this.api.doFileUpload(apiRoutes.SetStaffProfilePicRoute, formData, true)
    .pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        this.setProfilePicUriAtStaffStore(staffUserId, res.result.profilePicUri, res.result.updateDate);
      })
    );
  }

  remvoveStaff(staffId: string) {
    return this.api.doGet(apiRoutes.RemoveStaffRoute + '?staffId=' + staffId, true)
    .pipe(
      tap(res => {
        if (res.error !== null) {
          if (res.status === '404') {
            this.staffStore.removeStaff(staffId);
          }
          return;
        }

        this.staffStore.removeStaff(staffId);
      })
    );
  }

  private addStaffToStaffStore(
    staff: StaffCreateModel,
    userId: string,
    staffId: string,
    regDate: string) {
    const staffView: StaffViewModel = {
      staffId,
      staffUserId: userId,
      staffSalary: staff.staffSalary,
      fullName: staff.fullName,
      userName: staff.userName,
      email: staff.email,
      password: staff.password,
      phoneNumber: staff.phoneNumber,
      DOB: staff.DOB,
      gender: staff.gender,
      street: staff.street,
      city: staff.city,
      province: staff.province,
      profilePicUri: null,
      roles: staff.roles,
      regDate,
      updateDate: '----',
      isRemoved: false // at add time it is always false
    };

    const allStaff = this.staffStore.getStaffArray();
    allStaff.push(staffView);
    this.staffStore.storeStaffArray(allStaff);
  }

  private updateStaffAtStaffStore(staff: StaffUpdateModel, updateDate: string) {
    const allStaff = this.staffStore.getStaffArray();

    allStaff.forEach (st => {
      if (st.staffId === staff.staffId) {
        st.staffSalary =  staff.staffSalary;
        st.fullName = staff.fullName;
        st.userName = staff.userName;
        st.email = staff.email;
        st.password = staff.password;
        st.phoneNumber = staff.phoneNumber;
        st.DOB = staff.DOB;
        st.gender = staff.gender;
        st.street = staff.street;
        st.city = staff.city;
        st.province = staff.province;
        st.roles = staff.roles;
        st.updateDate = updateDate;
        return;
      }
    });

    this.staffStore.storeStaffArray(allStaff);
  }

  private setProfilePicUriAtStaffStore(staffUserId: string, picUri: any, updateDate: any) {
    const allStaff = this.staffStore.getStaffArray();

    allStaff.forEach (st => {
      if (st.staffUserId === staffUserId) {
        st.profilePicUri = picUri;
        st.updateDate = updateDate;
        return;
      }
    });

    this.staffStore.storeStaffArray(allStaff);
  }
}
