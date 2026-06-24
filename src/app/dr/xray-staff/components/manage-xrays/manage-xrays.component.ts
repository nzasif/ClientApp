import { Component, OnInit } from '@angular/core';
import { ReferredXrayViewModel } from '../../models/xray-staff-models';
import { XrayStaffService } from '../../services/xray-staff.service';
import { DrPracTimeViewModel } from 'src/app/dr/all-staff/models/dr-prac-time-models';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { DrPracTimeService } from 'src/app/dr/all-staff/services/dr-prac-time.service';
import { MatDialog } from '@angular/material/dialog';
import { SubmitXrayResultComponent } from '../submit-xray-result/submit-xray-result.component';
import { XraySignalRService } from '../../services/xray-signal-r.service';
import { XrayReferModel } from 'src/app/dr/models/xray-models';

@Component({
  selector: 'app-manage-xrays',
  templateUrl: './manage-xrays.component.html',
  styleUrls: ['./manage-xrays.component.scss']
})
export class ManageXraysComponent implements OnInit {

  submittedxrays: ReferredXrayViewModel[] = null;
  pendingxrays: ReferredXrayViewModel[] = null;

  submittedxraysCopy: ReferredXrayViewModel[] = null;
  pendingxraysCopy: ReferredXrayViewModel[] = null;

  selectedXray: ReferredXrayViewModel = null;

  drAllPracTimes: DrPracTimeViewModel[] = [];
  // for searching
  date: Date = null;
  drPracTimeName: string = null;

  msg: string;

  constructor(
    private xrayStaffService: XrayStaffService,
    private signalrService: XraySignalRService,
    private dateTimeService: DateTimeService,
    private drPracTimeService: DrPracTimeService,
    private dialog: MatDialog
  ) {
    drPracTimeService.getDrPracTimes().subscribe(res => {
      if (res.error !== null) {
        return;
      }

      this.drAllPracTimes = res.result.drPracTimes;
    });

    this.signalrService.connectToHub();
   }

  ngOnInit(): void {
    this.date = new Date(sessionStorage.getItem('xrayDate'));
    this.drPracTimeName = sessionStorage.getItem('drPracTimeName');

    this.getAllXrays();

    this.xrayStaffService.xrayStaffUpdateSubject.subscribe(model => {
      if (model.isRemoved) {
        // first search in pending
        this.removeXray(model.xrayId);
        return;
      }

      if (model.isRemovedAll) {
        this.removeAllXrays(model.reportId);
        return;
      }

      // otherwise it is an add
      this.getXray(model.xrayId);
    });
  }

  submitXrayFromPending(id) {
    this.dialog.open(SubmitXrayResultComponent,
      {data: {xrayId: id}
    }).afterClosed().subscribe(result => {
      if (result !== null && result !== undefined) {
        const xray = this.pendingxrays.find(t => t.xrayId === id);
        xray.xrayResult = result.xrayResult;
        xray.xraySubmitDateTime = result.xraySubmitDateTime;
        xray.attachmentUri = result.attachmentUri;

        // now add to submitted and remove from pending
        this.pendingxrays = this.pendingxrays.filter(t => t.xrayId !== xray.xrayId);

        this.submittedxrays.push(xray);
      }
    });
  }

  submitXrayFromSubmitted(id) {
    this.dialog.open(SubmitXrayResultComponent,
      {
        data: {xrayId: id}
      }).afterClosed().subscribe(result => {
      if (result !== null && result !== undefined) {

        this.submittedxrays.forEach(t => {
          if (t.xrayId === id) {
            t.xrayResult = result.xrayResult;
            t.xraySubmitDateTime = result.xraySubmitDateTime;
            t.attachmentUri = result.attachmentUri;
            t.xrayFee = result.xrayFee;
            return;
          }
        });
      }
    });
  }

  getAllXrays() {
    if (this.date === null || this.drPracTimeName === null) {
      return;
    }

    sessionStorage.setItem('xrayDate', this.date.toDateString());
    sessionStorage.setItem('drPracTimeName', this.drPracTimeName);

    const d = this.date.getDate();
    const m = this.date.getMonth() + 1; // as month is 0 - 11
    const y = this.date.getFullYear();

    this.xrayStaffService.getTodayReferredXrays(
      d, m, y, this.drPracTimeName
    ).subscribe(res => {
      if (res.error !== null) {
        this.msg = res.error.message;
        return;
      }

      const xrays = res.result.patXrays as ReferredXrayViewModel[];

      this.pendingxrays = xrays.filter(t => t.xrayResult === 'pending');
      this.submittedxrays = xrays.filter(t => t.xrayResult !== 'pending');

      this.pendingxraysCopy = this.pendingxrays;
      this.submittedxraysCopy = this.submittedxrays;
    });
  }

  // filteration
  filterPendingXrays(v: string) {
    if (v === null) {
      this.pendingxrays = this.pendingxraysCopy;
      return;
    }

    this.pendingxrays = this.pendingxraysCopy.filter(t =>
      t.patName.toLowerCase().includes(v.toLowerCase()));
  }

  filterSubmittedXrays(v: string) {
    if (v === null) {
      this.submittedxrays = this.submittedxraysCopy;
      return;
    }

    this.submittedxrays = this.submittedxraysCopy.filter(t =>
      t.patName.toLowerCase().includes(v.toLowerCase()));
  }

  private getXray(xrayId: string) {
    this.xrayStaffService.getReferredXray(xrayId).subscribe(res => {

      const xray = res.result.patXray as ReferredXrayViewModel;

      if (xray.xrayResult === 'pending') {
        // first filter
        this.pendingxraysCopy = this.pendingxraysCopy.filter(x => x.xrayId !== xray.xrayId);

        this.pendingxraysCopy.push(xray);
        this.pendingxrays = this.pendingxraysCopy;

        return;
      }

      this.submittedxraysCopy = this.submittedxraysCopy.filter(x => x.xrayId !== xray.xrayId);

      this.submittedxraysCopy.push(xray);
      this.submittedxrays = this.submittedxraysCopy;
    });
  }

  private removeXray(xrayId) {
    if (this.pendingxraysCopy.find(x => x.xrayId === xrayId) !== undefined) {
      this.pendingxraysCopy = this.pendingxraysCopy.filter(x => x.xrayId !== xrayId);
      this.pendingxrays = this.pendingxraysCopy;
      return;
    }

    // surely it is in submittedxyas
    this.submittedxraysCopy = this.submittedxraysCopy.filter(x => x.xrayId !== xrayId);
    this.submittedxrays = this.submittedxraysCopy;
  }

  private removeAllXrays(reportId: string) {
    if (this.pendingxraysCopy.find(x => x.patReportId === reportId) !== undefined) {
      this.pendingxraysCopy = this.pendingxraysCopy.filter(x => x.patReportId !== reportId);
      this.pendingxrays = this.pendingxraysCopy;
      return;
    }

    // surely it is in submittedxyas
    this.submittedxraysCopy = this.submittedxraysCopy.filter(x => x.patReportId !== reportId);
    this.submittedxrays = this.submittedxraysCopy;
  }
}
