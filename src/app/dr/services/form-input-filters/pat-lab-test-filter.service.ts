import { Injectable } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { startWith, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PatLabTestFilterService {

  constructor() { }

  patLabTestNameOptions: string[] = [
    'MP',
    'Widal',
    'Hepatitus'
  ];

  patLabTestResultOptions: string[] = [
    '+ve',
    '-ve'
  ];

    //////////////////////// filter lab test Names ////////////////////////////
    filterLabTestNames(labTestNameControl: AbstractControl): Observable<string[]> {
      return labTestNameControl.valueChanges
      .pipe(
        startWith(''),
        map(value => this.filterLabTestNameOptions(value))
        );
    }

    private filterLabTestNameOptions(value: string): string[] {
      const filterValue = value.toLowerCase();

      return this.patLabTestNameOptions.filter(option => option.toLowerCase().includes(filterValue));
    }

    /////////////////////// filter lab test Results /////////////////////////
    filterLabTestResults(labTestResultControl: AbstractControl): Observable<string[]> {
      return labTestResultControl.valueChanges
      .pipe(
        startWith(''),
        map(value => this.filterLabTestResutlOptions(value))
        );
    }

    private filterLabTestResutlOptions(value: string): string[] {
      // when form is reset then control value to set to null
      // .toLowerCase() can not operate on null
      const filterValue = value.toLowerCase();

      return this.patLabTestResultOptions.filter(option => option.toLowerCase().includes(filterValue));
    }
}
