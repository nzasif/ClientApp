import { Injectable } from '@angular/core';
import { DrDetailViewModel } from '../../models/dr-detail-models';

@Injectable({
  providedIn: 'root'
})
export class DrDetailStoreService {

  constructor() { }

  drDetailKey: 'drDetail';
  drHolidaysKey: 'drHolidays';
  drPracTimesKey: 'drPracTimes';

  getDrDetail(): DrDetailViewModel {
    const drDetail = localStorage.getItem(this.drDetailKey);
    return (drDetail !== null) ? JSON.parse(drDetail) : null;
  }

  storeDrDetail(drDetail: DrDetailViewModel) {
    localStorage.setItem(this.drDetailKey, JSON.stringify(drDetail));
  }

  removeDrInfo() {
    localStorage.removeItem(this.drDetailKey);
    localStorage.removeItem(this.drHolidaysKey);
    localStorage.removeItem(this.drPracTimesKey);
  }
}
