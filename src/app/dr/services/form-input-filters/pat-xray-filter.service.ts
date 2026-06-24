import { Injectable } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { startWith, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PatXrayFilterService {

  constructor() { }

  patXrayNameOptions: string[] = [
    'Stomach',
    'Chest'
  ];

  patXrayTypeOptions: string[] = [
    'Normal',
    'Ultra Sound'
  ];

  // patXrayResultOptions: string[] = [
  //
  // ];

    //////////////////////// filter xray Names ////////////////////////////
    filterXrayNames(xrayNameControl: AbstractControl): Observable<string[]> {
      return xrayNameControl.valueChanges
      .pipe(
        startWith(''),
        map(value => this.filterXrayNameOptions(value))
        );
    }

    private filterXrayNameOptions(value: string): string[] {
      // when form is reset then control value to set to null
      // .toLowerCase() can not operate on null
      const filterValue = value.toLowerCase();

      return this.patXrayNameOptions.filter(option => option.toLowerCase().includes(filterValue));
    }

    //////////////////////// filter xray Types ////////////////////////////
    filterXrayTypes(xrayTypeControl: AbstractControl): Observable<string[]> {
      return xrayTypeControl.valueChanges
      .pipe(
        startWith(''),
        map(value => this.filterXrayTypeOptions(value))
        );
    }

    private filterXrayTypeOptions(value: string): string[] {
      const filterValue = value.toLowerCase();

      return this.patXrayTypeOptions.filter(option => option.toLowerCase().includes(filterValue));
    }

    // //////////////////////// filter xray results ////////////////////////////
    // filterXrayResults(xrayResultControl: AbstractControl): Observable<string[]> {
    //   return xrayResultControl.valueChanges
    //   .pipe(
    //     startWith(''),
    //     map(value => this.filterXrayResultOptions(value))
    //     );
    // }

    // private filterXrayResultOptions(value: string): string[] {
    //   const filterValue = value.toLowerCase();

    //   return this.patXrayTypeOptions.filter(option => option.toLowerCase().includes(filterValue));
    // }
}
