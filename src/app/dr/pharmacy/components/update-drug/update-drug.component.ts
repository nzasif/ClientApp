import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PharmacyService } from '../../services/pharmacy.service';
import { DateTimeService } from 'src/app/shared/services/date-time.service';
import { FormGroup, FormControl } from '@angular/forms';
import { pharmacyRoutes } from '../../constants';
import { DrugViewModel } from '../../models/drug-models';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-update-drug',
  templateUrl: './update-drug.component.html',
  styleUrls: ['./update-drug.component.scss']
})
export class UpdateDrugComponent implements OnInit {

  inProcess = false;

  //#region drug form
  drugUpdateForm = new FormGroup({
    drugId: new FormControl('', {}),
    drugName: new FormControl('', {}),
    drugType: new FormControl('', {}),
    drugFormula: new FormControl('', {}),
    drugPurchasePrice: new FormControl('', {}),
    drugSalePrice: new FormControl('', {}),
    drugExpiryDate: new FormControl('', {}),
    drugCompany: new FormControl('', {}),
    drugAvailQuantity: new FormControl('', {}),
    drugWeight: new FormControl('', {})
  });

  get drugName() {
    return this.drugUpdateForm.get('drugName');
  }

  get drugType() {
    return this.drugUpdateForm.get('drugType');
  }

  get drugWeight() {
    return this.drugUpdateForm.get('drugWeight');
  }

  get drugFormula() {
    return this.drugUpdateForm.get('drugFormula');
  }

  get drugPurchasePrice() {
    return this.drugUpdateForm.get('drugPurchasePrice');
  }

  get drugSalePrice() {
  return this.drugUpdateForm.get('drugSalePrice');
  }

  get drugExpiryDate() {
  return this.drugUpdateForm.get('drugExpiryDate');
  }

  get drugCompany() {
  return this.drugUpdateForm.get('drugCompany');
  }

  get drugAvailQuantity() {
  return this.drugUpdateForm.get('drugAvailQuantity');
  }
  //#endregion

  constructor(
    private pharmacyService: PharmacyService,
    private router: Router,
    private route: ActivatedRoute,
    private dateTimeService: DateTimeService,
    private appResponse: AppService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      if (!p.has('drugId')) {
        this.appResponse.showResponse('Not found', 'error', 4);
        return;
      }

      this.pharmacyService.searchDrugLocally(p.get('drugId')).then(drug => {
        if (drug !== null) {
          this.initForm(drug);
          return;
        }

        this.appResponse.showResponse('drug not found', 'error', 5);
      });
    });
  }

  updateDrug() {
    if (!this.drugUpdateForm.valid) {
      this.appResponse.showResponse('not valid data', 'error', 5);
      return;
    }

    this.drugExpiryDate.setValue(this.dateTimeService.formateCSDate(this.drugExpiryDate.value));

    this.inProcess = true;

    this.pharmacyService.updateDrug(this.drugUpdateForm.value).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.router.navigate([pharmacyRoutes.listDrugs]);
      return;
    });
  }

  cancel() {
    this.drugUpdateForm.reset();
    this.router.navigate([pharmacyRoutes.listDrugs]);
  }

  private initForm(drug: DrugViewModel) {
    let date = '';

    const shortDateArray = drug.drugExpiryDate.split('/');

    date = shortDateArray[2] + '-';

    date += shortDateArray[0].length === 2 ? shortDateArray[0] : '0' + shortDateArray[0];

    date += '-' + (shortDateArray[1].length === 2 ? shortDateArray[1] : '0' + shortDateArray[1]);

    this.drugUpdateForm.setValue(drug);

    this.drugExpiryDate.setValue(date);
  }
}
