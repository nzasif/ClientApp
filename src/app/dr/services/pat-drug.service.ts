import { Injectable } from '@angular/core';
import {
  PatDrugViewModel,
  PatDrugUpdateModel,
  PatDrugCreateModel } from '../models/pat-drug-models';
import { IServerResponse } from '../../shared/interfaces/server-respose-interfaces';
import { Observable } from 'rxjs';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';

@Injectable({
  providedIn: 'root'
})

export class PatDrugService {

  private patDrugStore: NgForage;
  patDrugsKey = 'patDrugsKey';

  constructor(
    private ngf: NgForage,
    private api: ServerApiService
  ) {
    this.patDrugStore = ngf.clone({storeName: NgForageStores.patDrugStore});
  }

  getPatDrugs(patReportId: string, isFromServer = false): Observable<IServerResponse> {
    const patDrugs: PatDrugUpdateModel[] = [];

    return new Observable<IServerResponse>(sub => {
      this.patDrugStore.iterate<PatDrugUpdateModel, void>((patDrug, k, index) => {
        if (patDrug.patReportId === patReportId) {
          patDrugs.push(patDrug);
        }
      }).then(() => {
        if (/* patDrugs.length > 0 */isFromServer === false) {
          sub.next({
            status: '200',
            error: null,
            result: { patDrugs }
          });
          sub.complete();
          return;
        }

        // if not found then call server
        this.api.doGet(apiRoutes.ViewPatDrugsRoute + '?reportId=' + patReportId, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          // if no errors, add all patDrugs to localStorage
          const patDrugsView = res.result.patDrugs as PatDrugUpdateModel[];

          patDrugsView.forEach(patDrug => {
            this.patDrugStore.setItem(patDrug.patDrugId, patDrug).then(pD => {
              console.log('patDrug added with id: ' + pD.patDrugId);
            });
          });  // foreach ends

          sub.next(res);
          sub.complete();
        }); // api ends
      }); // first promise ends
    }); // new Observable<>() ends
  }

  // TODO: how to get out of foreach()
  getPatDrug(patDrugId: string): Promise<PatDrugUpdateModel> {
    return this.patDrugStore.getItem(patDrugId);
  }

  // store locally and also publish to server
  addPatDrug(patDrug: PatDrugCreateModel): Observable<IServerResponse> {

    // const drugType = patDrug.patDrugName.split(' ')[1].replace('(', '').replace(')', '').trim();

    return new Observable(sub => {
      this.isPatDrugExist(patDrug.patReportId, patDrug.patDrugName).then(r => {
        if (r) {
          console.log('duplicate patDrug not added');

          sub.next({
            status: '400',
            result: null,
            error: {type: 'dublicate', message: 'patient drug duplicate error'}
          });
          sub.complete();

          return;
        }

        // add at server
        this.api.doPost(apiRoutes.AddPatDrugRoute, patDrug, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();

            return;
          }

          const patDrugView: PatDrugUpdateModel = {
            patDrugId: res.result.patDrugId, // from api

            patDrugName: patDrug.patDrugName,
            drugGivenQuantity: patDrug.drugGivenQuantity,
            patDrugTime: patDrug.patDrugTime,
            patDrugInstruction: patDrug.patDrugInstruction,
            patDrugDosage: patDrug.patDrugDosage,
            patReportId: patDrug.patReportId
          };


          this.patDrugStore.setItem(patDrugView.patDrugId, patDrugView).then(drg => {
            console.log('pat drug added with id: ' + patDrugView.patDrugId);
            sub.next(res);
            sub.complete();
          });
        }); // api ends
      }); // promis ends
    }); // new Observable ends
  }

  updateDrug(patDrug: PatDrugUpdateModel): Observable<IServerResponse> {

    return new Observable(sub => {

      this.isPatDrugExist(patDrug.patReportId, patDrug.patDrugName, patDrug.patDrugId).then(r => {
        if (r) {
          console.log('duplicate patDrug not added');
          sub.next({
            status: '400',
            result: null,
            error: {type: 'dublicate', message: 'patDrug duplicate error'}
          });
          sub.complete();

          return;
        }

        this.api.doPost(apiRoutes.UpdatePatDrugRoute, patDrug, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
          }

          const patDrugView: PatDrugViewModel = {
            patDrugName: patDrug.patDrugName,
            patDrugId: patDrug.patDrugId,
            patReportId: patDrug.patReportId,
            drugGivenQuantity: patDrug.drugGivenQuantity,
            patDrugDosage: patDrug.patDrugDosage,
            patDrugInstruction: patDrug.patDrugInstruction,
            patDrugTime: patDrug.patDrugTime
          };

          this.patDrugStore.setItem(patDrugView.patDrugId, patDrugView).then(pD => {
            console.log('pat drug added, with id: ' + pD.patDrugId);
            sub.next(res);
            sub.complete();
          });
        }); // api ends
      }); // pormise ends
    }); // new Obsveble<>() ends
  }

  removePatDrug(patDrugId: string): Observable<IServerResponse> {
    // first remove at server
    // remove from localStorage
    return new Observable<IServerResponse>(sub => {
      const route = apiRoutes.RemovePatDrugRoute + '?patDrugId=' + patDrugId;
      this.api.doGet(route, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        this.patDrugStore.removeItem(patDrugId).then(() => {
          console.log('pat drug removed with id; ' + patDrugId);
        });

        sub.next(res);
        sub.complete();
      }); // api ends
    }); // new Observalbe() ends
  }

  private isPatDrugExist(reportId: string, pdrugName: string, patDrugId: string = null): Promise<boolean> {
    return this.patDrugStore.iterate<PatDrugUpdateModel, PatDrugUpdateModel>((pD, k, index) => {
      if (
        pD.patDrugName === pdrugName &&
        pD.patReportId === reportId) {
        return pD;
      }
    }).then(pdrug => {
      if (pdrug !== undefined && pdrug.patDrugId !== patDrugId) {
        return Promise.resolve(true);
      }

      return Promise.resolve(false);
    });
  }
}
