import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Observable } from 'rxjs';
import { PatDrugFilterService } from '../../../services/form-input-filters/pat-drug-filter.service';
import { PatDrugViewModel, PatDrugCreateModel, PatDrugUpdateModel } from '../../../models/pat-drug-models';
import { PatDrugService } from '../../../services/pat-drug.service';
import { PatReportService } from '../../..//services/pat-report.service';
import { PharmacyService } from 'src/app/dr/pharmacy/services/pharmacy.service';
import { DrugViewModel } from 'src/app/dr/pharmacy/models/drug-models';
import { MatDialog } from '@angular/material/dialog';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { AppService } from 'src/app/shared/services/app.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ValidationService } from 'src/app/dr/shared/services/validators/validation.service';
import { get } from 'http';

@Component({
  selector: 'app-dr-pat-drugs-form',
  templateUrl: './dr-pat-drugs-form.component.html',
  styleUrls: ['./dr-pat-drugs-form.component.scss']
})
export class DrPatDrugsFormComponent implements OnInit {

  inProcess = false;

  constructor(
    private drugFilters: PatDrugFilterService,
    private pharmacyService: PharmacyService,
    private patDrugService: PatDrugService,
    private reportService: PatReportService,
    private validationService: ValidationService,
    private dialog: MatDialog,
    private spinner: NgxSpinnerService,
    private appResponse: AppService
    ) { }

  patDrugs: PatDrugViewModel[] = [];

  currentAppoinId: string;
  currentReportId: string = null;
  // capture name from drugName control if it matches one of the drug in dr drugstore than
  // its Id will be retrieved and add to the patDrugCreateModel...
  // this will be done in the validator

//#region Drug Form
 drugsForm = new FormGroup({
    drugName: new FormControl('',
    {
      validators: [Validators.required, this.validateDrugName],
      updateOn: 'change'
    }),
    patDrugDosage: new FormControl(['']),
    patDrugTime: new FormControl(['']),
    patDrugInstruction: new FormControl(['']),
    patDrugGivenQuantity: new FormControl('1',
      {
        validators: [
          Validators.maxLength(50),
          Validators.minLength(1)
        ],
        updateOn: 'blur'
      })
  });

  get drugName() {
    return this.drugsForm.get('drugName');
  }

  get patDrugDosage() {
    return this.drugsForm.get('patDrugDosage');
  }

  get patDrugTime() {
    return this.drugsForm.get('patDrugTime');
  }

  get patDrugInstruction() {
    return this.drugsForm.get('patDrugInstruction');
  }

  get patDrugGivenQuantity() {
    return this.drugsForm.get('patDrugGivenQuantity');
  }
  //#endregion

  filteredDrugTimes: Observable<string[]>;
  filteredDrugDosage: Observable<string[]>;

  filteredDrugNames: Observable<string[]>;

  // setFormForEditPatDrug() will store patDrugId in
  // this property....
  // updatePatDrug() will use this to...
  patDrugId;
  //
  isEdit = false;
  drugQuanitityNotAvail = false;

  ngOnInit(): void {

    this.filteredDrugNames = this.drugFilters.filterDrugs(this.drugName);

    this.filteredDrugTimes = this.drugFilters.filterDrugTime(this.patDrugTime);

    this.filteredDrugDosage = this.drugFilters.filterDrugDosage(this.patDrugDosage);

    this.reportService.currentReportChangeSubject.subscribe(r => {
      this.currentAppoinId = r.appointId;
      this.currentReportId = r.reportId;

      // for updating UI
      this.getAllPatDrugs();
      this.resetForm();
    });

    this.reportService.reportCanceledSubject.subscribe(r => {
      this.resetForm();
    });
  }

  validateDrugName(drugNameControl: AbstractControl): ValidationErrors | null {

    const name: string = drugNameControl.value;

    if (name === null || undefined) {
      return null;
    }

    const match = /.*\s\(.*\)\s\([\d]\.?[\d]?\s?(?:mg|ml)\)$/is.exec(name);

    if (match === null || match.length === 0) {
      return {notValid: {value: 'drug name is not valid, should be; name (type) (weight)'}};
    }

    return null;
  }


  // // drug name auto complete
  // // it is showing name of the drug
  // // as the control value is set to drugId
  // displayFilteredDrugName(drug: DrugViewModel): string {
  //   return drug && drug.drugName ? drug.drugName : '';
  // }

  // Add pat drug
  addPatDrug() {
    if (this.currentReportId === null) {
      this.appResponse.showResponse('Please click on one of the appointment to init report.', 'error', 5);
      return;
    }

    if (!this.drugsForm.valid) {
      this.appResponse.showResponse('drug form is not valid', 'error', 5);
      return;
    }

    const array = (this.drugName.value as string).split(' ');

    const drugName = array[0].trim();
    const drugType = array[1].replace('(', '').replace(')', '').trim();
    const drugWeight = array[2].replace('(', '').replace(')', '').trim();

    this.pharmacyService.getDrugQuantity(drugName, drugType, drugWeight).then(drgQ => {
      if (drgQ < this.patDrugGivenQuantity.value && drgQ !== -1) {
        this.appResponse.showResponse('drug found in your store but quantity is less then the given quantity', 'error', 5);
        return;
      }

      const patDrug: PatDrugCreateModel = {
        patDrugName: this.drugName.value,
        patDrugDosage: this.patDrugDosage.value,
        patDrugTime: this.patDrugTime.value,
        patDrugInstruction: this.patDrugInstruction.value,
        drugGivenQuantity: this.patDrugGivenQuantity.value,
        patReportId: this.currentReportId
      };

      this.inProcess = true;
      this.patDrugService.addPatDrug(patDrug).subscribe(res => {
        this.inProcess = false;
        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 5);
          return;
        }

        this.getAllPatDrugs();
        this.resetForm();

        this.appResponse.showResponse('successfully added', 'success', 2);
      });
    });
  }

  // remove patDrug
  removePatDrug(patDrugId: string) {
    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.inProcess = true;
        this.patDrugService.removePatDrug(patDrugId).subscribe(res => {
          this.inProcess = false;
          if (res.error !== null) {
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }

          this.appResponse.showResponse('drug removed successfully', 'success', 2);
          this.patDrugs = this.patDrugs.filter(d => d.patDrugId !== patDrugId);
        });
      }
    });
  }

  // edit: just fill the form to update by addPatDrug method
  setFormForEditPatDrug(patDrugId: string) {

    const patDrug: PatDrugViewModel = this.patDrugs.find(d => d.patDrugId === patDrugId);

    this.patDrugId = patDrugId;

    this.drugsForm.reset({
      drugName: patDrug.patDrugName,
      patDrugDosage: patDrug.patDrugDosage,
      patDrugGivenQuantity: patDrug.drugGivenQuantity,
      patDrugInstruction: patDrug.patDrugInstruction,
      patDrugTime: patDrug.patDrugTime
    }, {
      onlySelf: false,
      emitEvent: false
    });

    this.isEdit = true;
  }

  updatePatDrug() {
    if (!this.drugsForm.valid) {
      this.appResponse.showResponse('drug could not be added, fix errors', 'error', 5);
      return;
    }

    const array = (this.drugName.value as string).split(' ');

    const drugName = array[0].trim();
    const drugType = array[1].replace('(', '').replace(')', '').trim();
    const drugWeight = array[2].replace('(', '').replace(')', '').trim();

    this.pharmacyService.getDrugQuantity(drugName, drugType, drugWeight).then(drgQ => {
      if (drgQ !== -1 && this.patDrugGivenQuantity.value > drgQ) {
        this.appResponse.showResponse('drug available quantity is less than the given quantity.', 'error', 5);
        return;
      }

      const patDrug: PatDrugUpdateModel = {
        patDrugId: this.patDrugId, // local var; set by setFormForEditPatDrug()
        patDrugName: this.drugName.value,
        drugGivenQuantity: this.patDrugGivenQuantity.value,
        patDrugDosage: this.patDrugDosage.value,
        patDrugInstruction: this.patDrugInstruction.value,
        patDrugTime: this.patDrugTime.value,
        patReportId: this.currentReportId,
      };

      this.inProcess = true;
      this.patDrugService.updateDrug(patDrug).subscribe(res => {
        this.inProcess = false;
        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 5);
          return;
        }

        this.isEdit = false;
        this.getAllPatDrugs();
        this.resetForm();
        this.appResponse.showResponse('updated.', 'success', 2);
      });
    });
  }

  resetForm() {
    this.drugsForm.reset('', {
      onlySelf: false,
      emitEvent: false
    });

    this.isEdit = false;
  }

  getAllPatDrugs(isFromServer = false) {
    this.patDrugs = [];

    this.inProcess = true;

    this.patDrugService.getPatDrugs(this.currentReportId, isFromServer).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        if (res.status !== '404') {
          this.appResponse.showResponse(res.error.message, 'error', 5);
        }
        // otherwise an empty table will be shown
        return;
      }

      this.patDrugs = res.result.patDrugs;
    });
  }
}
