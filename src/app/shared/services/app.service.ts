import { Injectable, Inject } from '@angular/core';
import { MatSnackBar, MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { Subject } from 'rxjs';
import { NgForage } from 'ngforage';
import { NgForageStores } from '../local-constants/ngf-constants';

@Injectable({
  providedIn: 'root'
})
export class AppService {

  // this is used to show status whether we are connected to internet or not
  // whether data is retirived from server or localStorage
  //
  // true means => online
  // false means => offline
  headerStatusBarSubject = new Subject<boolean>();

  constructor(
    private snackbar: MatSnackBar,
    private ngforage: NgForage
  ) {}

  showResponse(msg: string, css: string, durationInSec = 10) {
    this.snackbar.open(msg, 'X', {
      panelClass: css,
      duration: durationInSec * 1000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
    }).onAction().subscribe(() => {
      this.snackbar.dismiss();
    });
  }

  isOnline(): boolean {
    return navigator.onLine;
  }

  clearAllCache() {
    this.ngforage.clone({storeName: NgForageStores.appointStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.initReportStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.patDrugStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.labTestStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.xrayStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.patMedHistoryStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.drMessageStore}).clear();

    this.ngforage.clone({storeName: NgForageStores.drPracTimeStore}).clear();

    // this.ngforage.clone({storeName: NgForageStores.drugStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.prescriptionStore}).clear();

    this.ngforage.clone({storeName: NgForageStores.paymentStore}).clear();

    // this.ngforage.clone({storeName: NgForageStores.drPracTimeStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.drHolidayStore}).clear();

    this.ngforage.clone({storeName: NgForageStores.referredLabTestStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.referredXrayStore}).clear();

    // pat
    this.ngforage.clone({storeName: NgForageStores.patAppointmentStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.patReviewStore}).clear();
    this.ngforage.clone({storeName: NgForageStores.conversationStore}).clear();
  }

  clearMedHistories() {
    this.ngforage.clone({storeName: NgForageStores.patMedHistoryStore}).clear();
  }
}
