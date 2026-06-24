import { Injectable } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Observable, from } from 'rxjs';
import { startWith, map, tap, delay } from 'rxjs/operators';
import { DrugViewModel } from '../../pharmacy/models/drug-models';
import { PharmacyService } from '../../pharmacy/services/pharmacy.service';

@Injectable({
  providedIn: 'root'
})
export class PatDrugFilterService {

  constructor(private pharmacyService: PharmacyService) {
   }

  allDrugs: DrugViewModel[] = null;

  patDrugTimeOptions: string[] = [
    '2 times in a day',
    '3 times in a day',
    '4 times in a day',
    'At morning',
    'At evening',
    'before sleep'
  ];

  patDrugDosageOptions: string[] = [
    '2 tea-spoon',
    '3 tea-spoon',
    '1 tablet per-time',
    '2 tablet per-time',
    '1 cc',
    '2 cc',
    '3 cc',
    '4 cc',
    '5 cc'
  ];


  // filteredDrugs: DrugViewModel[] = [];
  filteredDrugNames: string[] = [];

  filterDrugs(drugNameControl: AbstractControl): Observable<string[]> {
    // return new Observable<DrugViewModel[]>(sub => {
    //   drugNameControl.valueChanges
    //   .pipe(
    //     tap(v => {
    //       const drug = v.value as DrugViewModel;
    //       console.log(drug);
    //       if (drug === null) {
    //         sub.next([]);
    //         sub.complete();
    //         console.log('null');
    //         return;
    //       }
    //       this.pharmacyService.searchDrugByName(drug.drugName).then(drgs => {
    //         sub.next(drgs);
    //         sub.complete();
    //         console.log(drgs);
    //       }); // promise
    //     }) // tap
    //   ); // pip
    // }); // new obsrble
    return drugNameControl.valueChanges
    .pipe(
      tap(value => this.filterDrugsByName(value)),
      // for promise to resolve in filterDrugsByName() method (in tap)
      delay(10),
      map(name => name ? this.filteredDrugNames : [])
    );
  }

  private async filterDrugsByName(drugName: string = 'plchldr') {
    // when form is reset then control value to set to null
    // .toLowerCase() can not operate on null
    const filteredDrugs = await this.pharmacyService.searchDrugByName(drugName);
    this.filteredDrugNames = filteredDrugs.map(d => d.drugName + ` (${d.drugType}) (${d.drugWeight})`);
  }

  // filter drugTimes
  filterDrugTime(drugTimeControl: AbstractControl): Observable<string[]> {
    return drugTimeControl.valueChanges
    .pipe(
      startWith(''),
      map(value => this.filterDrugTimeOptions(value))
      );
  }

  private filterDrugTimeOptions(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.patDrugTimeOptions.filter(option => option.toLowerCase().includes(filterValue));
  }

  //////////////////////// filter drugDosage ////////////////////////////
  filterDrugDosage(drugDosageControl: AbstractControl): Observable<string[]> {
    return drugDosageControl.valueChanges
    .pipe(
      startWith(''),
      map(value => this.filterDrugDosageOptions(value))
      );
  }

  private filterDrugDosageOptions(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.patDrugDosageOptions.filter(option => option.toLowerCase().includes(filterValue));
  }
}
