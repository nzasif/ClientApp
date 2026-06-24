import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { PharmacyService } from '../../services/pharmacy.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { pharmacyRoutes } from '../../constants';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-add-drug',
  templateUrl: './add-drug.component.html',
  styleUrls: ['./add-drug.component.scss']
})
export class AddDrugComponent implements OnInit {

  inProcess = false;

  constructor(
    private pharmacyService: PharmacyService,
    private router: Router,
    private dateTimeService: DateTimeService,
    private appResponse: AppService
  ) { }

  //#region drug form
  drugCreateForm = new FormGroup({
    drugName: new FormControl('', {}),
    drugType: new FormControl('', {}),
    drugFormula: new FormControl('', {}),
    drugPurchasePrice: new FormControl('', {}),
    drugSalePrice: new FormControl('', {}),
    drugExpiryDate: new FormControl('', {}),
    drugCompany: new FormControl('', {}),
    drugAvailQuantity: new FormControl('', {}),
    drugWeight: new FormControl('', {}),
  });

  get drugName() {
  return this.drugCreateForm.get('drugName');
  }

  get drugType() {
  return this.drugCreateForm.get('drugType');
  }

  get drugWeight() {
    return this.drugCreateForm.get('drugWeight');
  }

  get drugFormula() {
  return this.drugCreateForm.get('drugFormula');
  }

  get drugPurchasePrice() {
  return this.drugCreateForm.get('drugPurchasePrice');
  }

  get drugSalePrice() {
  return this.drugCreateForm.get('drugSalePrice');
  }

  get drugExpiryDate() {
  return this.drugCreateForm.get('drugExpiryDate');
  }

  get drugCompany() {
  return this.drugCreateForm.get('drugCompany');
  }

  get drugAvailQuantity() {
  return this.drugCreateForm.get('drugAvailQuantity');
  }
//#endregion

  ngOnInit(): void {
  }

  addDrug() {
    this.inProcess = true;

    if (!this.drugCreateForm.valid) {
      this.appResponse.showResponse('Please enter valid data', 'error', 5);
      this.inProcess = false;
      return;
    }

    this.drugExpiryDate.setValue(this.dateTimeService.formateCSDate(this.drugExpiryDate.value));

    this.pharmacyService.addDrug(this.drugCreateForm.value).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      this.appResponse.showResponse('Added successfully.', 'success', 2);
      // this.router.navigate([pharmacyRoutes.listDrugs]);
      return;
    });
  }

  cancel() {
    this.drugCreateForm.reset();
    this.router.navigate([pharmacyRoutes.listDrugs]);
  }
}
