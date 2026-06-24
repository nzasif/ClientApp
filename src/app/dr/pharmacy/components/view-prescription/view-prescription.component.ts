import { Component, OnInit } from '@angular/core';
import { PharmacyService } from '../../services/pharmacy.service';
import { SignalRService } from '../../services/signal-r.service';
import { DrPracTimeViewModel } from 'src/app/dr/all-staff/models/dr-prac-time-models';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { Prescription } from '../../models/pat-prescription-models';
import { DrPracTimeService } from 'src/app/dr/all-staff/services/dr-prac-time.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-view-prescription',
  templateUrl: './view-prescription.component.html',
  styleUrls: ['./view-prescription.component.scss']
})
export class ViewPrescriptionComponent implements OnInit {

  inProcess = false;

  constructor(
    private pharmacy: PharmacyService,
    private pharmacySignalr: SignalRService,
    private dateTime: DateTimeService,
    private drPracTimeService: DrPracTimeService,
    private appResponse: AppService,
  ) {
    pharmacySignalr.connectToHub();
  }

  prescriptions: Prescription[] = [];
  prescriptionsCopy: Prescription[] = [];

  drAllPracTimes: DrPracTimeViewModel[] = [];

  // for searching
  date: Date = null;
  drPracTimeName: string = null;

  msg: string;

  ngOnInit(): void {
    this.drPracTimeService.getDrPracTimes().subscribe(res => {
      if (res.error !== null) {
        console.log(res.error.message);
        return;
      }

      this.drAllPracTimes = res.result.drPracTimes;
    });

    this.pharmacy.updatePharmacySubject.subscribe(res => {

      if (res.isRemoved) {
        this.prescriptionsCopy = this.prescriptionsCopy.filter(t => t.reportId !== res.reportId);
        this.prescriptions = this.prescriptionsCopy;
        return;
      }

      this.getPrescription(res.reportId);
    });

    this.date = new Date(sessionStorage.getItem('prescriptionsDate'));
    this.drPracTimeName = sessionStorage.getItem('prescriptionsTime');

    this.getAllPrescriptions();
  }

  getAllPrescriptions(isFromServer = false) {
    if (this.date === null || this.drPracTimeName === null) {
      return;
    }
    this.inProcess = true;

    sessionStorage.setItem('prescriptionsDate', this.date.toDateString());
    sessionStorage.setItem('prescriptionsTime', this.drPracTimeName);

    const d = this.date.getDate();
    const m = this.date.getMonth() + 1;
    const y = this.date.getFullYear();

    this.pharmacy.getAllPrescriptions(d, m, y, this.drPracTimeName, isFromServer).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        this.prescriptions = [];
        return;
      }

      this.prescriptions = (res.result.allPrescriptions as Prescription[]).reverse();
      this.prescriptionsCopy = this.prescriptions;
    });
  }

  filterPrescriptions(v: string) {
    if (this.prescriptionsCopy.length === 0) {
      return;
    }

    if (v === null) {
      this.prescriptions = this.prescriptionsCopy;
      return;
    }

    this.prescriptions = this.prescriptionsCopy.filter(
      t => t.patName.toLowerCase().includes(v.toLowerCase())
    );
  }

  private getPrescription(reportId: string) {
    this.inProcess = true;

    this.pharmacy.getPrescription(reportId).subscribe(res => {
      this.inProcess = false;
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      const t = res.result.prescription as Prescription;

      // if it is an update from drSignalr then remove the old one.
      this.prescriptionsCopy = this.prescriptionsCopy.filter(tr => tr.reportId !== t.reportId);

      this.prescriptionsCopy.unshift(t);
      this.prescriptions = this.prescriptionsCopy;
    });
  }
}
