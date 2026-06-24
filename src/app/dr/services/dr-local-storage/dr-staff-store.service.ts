import { Injectable } from '@angular/core';
import { StaffViewModel } from '../../models/staff-manage-models';

@Injectable({
  providedIn: 'root'
})
export class DrStaffStoreService {

  constructor() { }

  staffArrayKey = 'staffArrayKey';

  storeStaffArray(staffArray: StaffViewModel[]) {
    localStorage.setItem(this.staffArrayKey, JSON.stringify(staffArray));
  }

  getStaffArray(): StaffViewModel[] {
    const staffArray = localStorage.getItem(this.staffArrayKey);
    if (staffArray !== null) {
      return JSON.parse(staffArray);
    }

    return [];
  }

  getStaffIdsInRole(role: string): string[] {
    const staffJsonArray = localStorage.getItem(this.staffArrayKey);
    if (staffJsonArray !== null) {
      const staffArray = JSON.parse(staffJsonArray) as StaffViewModel[];
      const staffsUserIds: string[] =  staffArray.map(st => {
        if (st.roles.includes(role)) {
          if (st.staffUserId !== undefined) {
            return st.staffUserId;
          }
        }
      });

      return staffsUserIds.length > 0 ? staffsUserIds : null;
    }

    return null;
  }

  removeStaff(staffId: string) {
    let staffArray = this.getStaffArray();
    staffArray = staffArray.filter(st => st.staffId !== staffId);

    this.storeStaffArray(staffArray);
  }
}
