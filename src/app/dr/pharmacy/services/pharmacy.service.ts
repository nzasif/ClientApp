import { Injectable } from '@angular/core';
import { DrugViewModel, DrugCreateModel, DrugUpdateModel } from '../models/drug-models';
import { IServerResponse } from '../../../shared/interfaces/server-respose-interfaces';
import { Observable, from, of, Subject } from 'rxjs';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { Prescription, UpdatePharmacyModel } from '../models/pat-prescription-models';

@Injectable({
  providedIn: 'root'
})

export class PharmacyService {

  private drugStore: NgForage;
  private prescriptionStore: NgForage;

  constructor(
    private ngf: NgForage,
    private api: ServerApiService
  ) {
    this.drugStore = ngf.clone({storeName: NgForageStores.drugStore});
    this.prescriptionStore = ngf.clone({storeName: NgForageStores.prescriptionStore});
  }

  updatePharmacySubject = new Subject<UpdatePharmacyModel>();

  getAllDrugs(): Observable<IServerResponse> {

    const allDrugs: DrugViewModel[] = [];

    return new Observable<IServerResponse>(sub => {

      this.drugStore.iterate((v: DrugViewModel, k, index) => {
        allDrugs.push(v);
      }).then(() => {
        if (allDrugs.length > 0) {
            sub.next( {status: '200', error: null, result: { allDrugs }} );
            sub.complete();
            return;
        }

        // if not found, get from server
        this.api.doGet(apiRoutes.GetAllDrugsRoute, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          if (res.result.allDrugs === null) {
            sub.next(res);
            sub.complete();
            return;
          }
          const drugs =  res.result.allDrugs as DrugViewModel[];

          drugs.forEach(drug => {
            this.drugStore.setItem(drug.drugId, drug).then(() => {
              console.log('drug saved at localStorage with drugId: ' + drug.drugId);
            });
          });

          sub.next(res);
          sub.complete();
        }); // api. ends
      }); // promise with then
    }); // return new observalbel<>() ends
  }

  addDrug(drugCreateModel: DrugCreateModel): Observable<IServerResponse> {
    return new Observable(sub => {
      this.isDuplicateDrug(
        drugCreateModel.drugName,
        drugCreateModel.drugType,
        drugCreateModel.drugWeight
      ).then(r => {
        if (r) {
          sub.next({
            status: '400',
            error: {type: 'dubplicate', message: 'duplicate drug error'},
            result: null
          });
          sub.complete();
          return;
        }

        // it is new drug add at server
        this.api.doPost(apiRoutes.AddDrugRoute, drugCreateModel, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          // if added, now add to localStorage
          // prepare it.
          const drugViewModel: DrugViewModel = {
            drugId: res.result.drugId,
            drugExpiryDate: res.result.drugExpiryDate,
            //
            drugName: drugCreateModel.drugName,
            drugFormula: drugCreateModel.drugFormula,
            drugType: drugCreateModel.drugType,
            drugCompany: drugCreateModel.drugCompany,
            drugAvailQuantity: drugCreateModel.drugAvailQuantity,
            drugPurchasePrice: drugCreateModel.drugPurchasePrice,
            drugSalePrice: drugCreateModel.drugSalePrice,
            drugWeight: drugCreateModel.drugWeight
          };

          this.drugStore.setItem(drugViewModel.drugId, drugViewModel).then(d => {
            console.log('new drug added to localStorage: with key: ' + d.drugId);
          });

          sub.next(res);
          sub.complete();
        }); // setItem promise ends
      }); // duplicate check promise ends
    }); // new Observable<>() ends
  }

  updateDrug(drugUpdateModel: DrugUpdateModel): Observable<IServerResponse> {
    return new Observable(sub => {
    // check if this drug exist locally
      this.isDuplicateDrug(
        drugUpdateModel.drugName,
        drugUpdateModel.drugType,
        drugUpdateModel.drugWeight
      ).then(r => {
        if (r) {
          sub.next({
            status: '400',
            error: {type: 'dubplicate', message: 'duplicate drug error'},
            result: null
          });
          sub.complete();
          return;
        }

        // it is new drug add at server
        this.api.doPost(apiRoutes.UpdateDrugRoute, drugUpdateModel, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          // if updated, now update at localStorage
          // prepare it.
          this.drugStore.getItem<DrugViewModel>(drugUpdateModel.drugId).then(drug => {
            drug.drugExpiryDate = res.result.drugExpiryDate,

            drug.drugCompany = drugUpdateModel.drugCompany;
            drug.drugAvailQuantity = drugUpdateModel.drugAvailQuantity;
            // drug.drugExpiryDate = drugUpdateModel.drugExpiryDate;
            drug.drugFormula = drugUpdateModel.drugFormula;
            drug.drugName = drugUpdateModel.drugName;
            drug.drugPurchasePrice = drugUpdateModel.drugPurchasePrice;
            drug.drugSalePrice = drugUpdateModel.drugSalePrice;
            drug.drugType = drugUpdateModel.drugType;
            drug.drugWeight = drugUpdateModel.drugWeight;

            this.drugStore.setItem(drug.drugId, drug).then(d => {
              console.log('drug updated at localStorage: key: ' + d.drugId);

              sub.next(res);
              sub.complete();
            });
          });
        }); // setItem promise ends
      }); // iterate promise ends
    }); // new Observable<>() ends
  }

  // DrugviewModel is also DrugModel itself
  removeDrug(drugId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.api.doGet(apiRoutes.DeleteDrugRoute + '?drugId=' + drugId, true).subscribe(res => {
        if (res.error !== null) {
          if (res.status === '404') {
            this.drugStore.removeItem(drugId);
          }
          sub.next(res);
          sub.complete();
          return;
        }

        // delete at localStorage
        this.drugStore.removeItem(drugId).then(() => {
          console.log('drug removed');
          sub.next(res);
          sub.complete();
        });
      });
    });
  }

  // DrugviewModel is also DrugModel itself
  searchDrugLocally(drugId: string): Promise<DrugViewModel> {
    return this.drugStore.getItem<DrugViewModel>(drugId);
  }

  searchDrugByName(drugName: string): Promise<DrugViewModel[]> {
    const drugs: DrugViewModel[] = [];

    return this.drugStore.iterate<DrugViewModel, void>((drg, k, i) => {
      if (drg.drugName.toLowerCase().includes(drugName.toLowerCase())) {
        drugs.push(drg);
      }
    }).then(() => {
      return Promise.resolve(drugs);
    });
  }

  isDrugExist(drugId: string): Promise<boolean> {
    return this.drugStore.getItem<DrugViewModel>(drugId).then(drug => {
      if (drug !== null) {
        return Promise.resolve(true);
      }
      return Promise.resolve(false);
    });
  }

  getDrugQuantity(drugName: string, drugType: string, drugWeight): Promise<number> {
    return this.drugStore.iterate<DrugViewModel, DrugViewModel>((v, k, i) => {
      if (v.drugName === drugName && v.drugType === drugType && drugWeight) {
        return v;
      }
    }).then(drg => {
      if (drg !== undefined && drg !== null) {
        return Promise.resolve(drg.drugAvailQuantity);
      }
      // when not found
      return Promise.resolve(-1);
    });
  }

  private isDuplicateDrug(name, type, wieght, drugId = null ): Promise<boolean> {
    return this.drugStore.iterate<DrugViewModel, DrugViewModel>((drug, k, index) => {
      if (
        name === drug.drugName &&
        type === drug.drugType &&
        wieght === drug.drugWeight) {

          if (drugId !== null && drugId === drug.drugId) {
            // it is the same drug (updating)
            return undefined;
          }

          return drug;
        }
    }).then(drug => {
      if (drug !== undefined) {
        return Promise.resolve(true);
      }
      return Promise.resolve(false);
    });
  }

  getAllPrescriptions(d, m, y, drPracTimeName: string, isFromServer = false): Observable<IServerResponse> {
    let allPrescriptions: Prescription[] = [];

    return new Observable<IServerResponse>(sub => {
      this.prescriptionStore.iterate((v: Prescription, k, index) => {
        if (
          (v.reportDateObj.getMonth() + 1) === m &&
          v.reportDateObj.getDate() === d &&
          v.reportDateObj.getFullYear() === y &&
          v.pracTimeName === drPracTimeName
          ) {
            allPrescriptions.push(v);
          }
      }).then(() => {
        if (allPrescriptions.length > 0 && isFromServer === false) {
            sub.next( {status: '200', error: null, result: { allPrescriptions }} );
            sub.complete();
            return;
        }

        // if not found, get from server
        const route = apiRoutes.ViewAllPrescriptionsRoute + `?d=${d}&m=${m}&y=${y}&drPracTimeName=${drPracTimeName}`;
        this.api.doGet(route, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          if (res.result.allPrescriptions === null) {
            sub.next(res);
            sub.complete();
            return;
          }
          allPrescriptions =  res.result.allPrescriptions as Prescription[];

          allPrescriptions.forEach(t => {
            t.reportDateObj = new Date(t.reportDate);
            this.prescriptionStore.setItem(t.reportId, t).then((tr) => {
              console.log('prescription saved at localStorage with reportId: ' + tr.reportId);
            });
          });

          sub.next(res);
          sub.complete();
        }); // api. ends
      }); // promise with then
    });
  }

  getPrescription(reportId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.prescriptionStore.getItem<Prescription>(reportId)
      .then((prescription) => {
        if (prescription !== null) {
            sub.next( {status: '200', error: null, result: { prescription }} );
            sub.complete();
            return;
        }

        // if not found, get from server
        const route = apiRoutes.ViewPrescriptionRoute + `?reportId=${reportId}`;
        this.api.doGet(route, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          const tr =  res.result.prescription as Prescription;

          this.prescriptionStore.setItem(tr.reportId, tr).then((t) => {
            console.log('prescription saved at localStorage with reportId: ' + t.reportId);
          });

          sub.next(res);
          sub.complete();
        }); // api. ends
      }); // promise with then
    });
  }

  // called from signalr
  updatePharmacy(model: UpdatePharmacyModel) {
    if (model.isRemoved) {
      this.removePrescription(model.reportId).then(() => {
        this.updatePharmacySubject.next(model);
      });
      return;
    }

    this.getPrescriptionFromServer(model.reportId).subscribe(res => {
      this.updatePharmacySubject.next(model);
    });
  }

  private getPrescriptionFromServer(reportId: string): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      const route = apiRoutes.ViewPrescriptionRoute + `?reportId=${reportId}`;
      this.api.doGet(route, true).subscribe(res => {
        if (res.error !== null) {
          sub.next(res);
          sub.complete();
          return;
        }

        const tr =  res.result.prescription as Prescription;

        this.prescriptionStore.setItem(tr.reportId, tr).then((t) => {
          console.log('prescription saved at localStorage with reportId: ' + t.reportId);
          sub.next(res);
          sub.complete();
        });
      });
    });
  }


  private removePrescription(reportId: string) {
    return this.prescriptionStore.removeItem(reportId);
  }
}
