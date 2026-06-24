import { Component, OnInit } from '@angular/core';
import { DrSignalRService } from '../services/signal-r/dr-signal-r.service';
import { PharmacyService } from '../pharmacy/services/pharmacy.service';
import { AppService } from 'src/app/shared/services/app.service';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';

@Component({
  selector: 'app-dr-pat-report-gen',
  templateUrl: './dr-pat-report-gen.component.html',
  styleUrls: ['./dr-pat-report-gen.component.scss']
})
export class DrPatReportGenComponent implements OnInit {

  appointStore: NgForage;

  constructor(
    private drSiganlR: DrSignalRService,
    private pharmcy: PharmacyService,
    private appResponse: AppService,
    private ngf: NgForage
  ) {
    // if drugs not loaded to localStorage this will
    // load them before dr use.
    pharmcy.getAllDrugs().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      console.log('drugs loaded');

      appResponse.clearMedHistories();
    });

    this.appointStore = ngf.clone({storeName: NgForageStores.appointStore});
  }

  ngOnInit(): void {
    this.drSiganlR.connectToHub()
    .then(() => {
      console.log('connected');
    })
    .catch(er => {
      console.log(er);
    });

    const date = new Date();
    this.appointStore.getItem<Date>(NgForageStores.appointsLastSavedDateKey).then(d => {
      if (d !== null) {
        if (d.getDate() !== date.getDate()
        || d.getMonth() !== date.getMonth()
        || d.getFullYear() !== date.getFullYear()) {
          this.appointStore.clear();
        }
      }
    });

  }

}
