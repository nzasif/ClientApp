import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { DrugViewModel } from 'src/app/dr/pharmacy/models/drug-models';
import { PharmacyService } from 'src/app/dr/pharmacy/services/pharmacy.service';

@Injectable({
  providedIn: 'root'
})
export class ValidationService {

  constructor(
    private pharmacy: PharmacyService
  ) { }

  validateDrugName() {
    return (drugNameControl: AbstractControl): Promise<ValidationErrors | null> => {

      const array = (drugNameControl.value as string).split(' ');

      const match = /.*\s\(.*\)\s\([\d]\.?[\d]?\s?(?:mg|ml)\)$/is.exec(drugNameControl.value);

      if (match.length === 0) {
        return Promise.resolve({nullError: {value: 'drug name is not valid, should be; name (type) (weight)'}});
      }

      return null;
    };
  }
}
