import { Component, OnInit } from '@angular/core';
import { PharmacyService } from '../../services/pharmacy.service';
import { DrugViewModel } from '../../models/drug-models';
import { Router, ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { pharmacyRoutes } from '../../constants';
import { MatDialog } from '@angular/material/dialog';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-list-drugs',
  templateUrl: './list-drugs.component.html',
  styleUrls: ['./list-drugs.component.scss']
})
export class ListDrugsComponent implements OnInit {

  addNewRoute = pharmacyRoutes.addDrug;

  allDrugs: DrugViewModel[] = [];
  allDrugsCopy: DrugViewModel[] = [];

  constructor(
    private pharmacyService: PharmacyService,
    private router: Router,
    private appResponse: AppService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.getAllDrugs();
  }

  filterDrugs(drugName) {
    if (drugName !== null) {
      drugName = drugName.toLocaleLowerCase();

      this.allDrugs = this.allDrugsCopy.filter(d => d.drugName.toLocaleLowerCase().includes(drugName));
      return;
    }

    this.allDrugs = this.allDrugsCopy;
  }

  delete(drugId) {
    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.pharmacyService.removeDrug(drugId).subscribe(res => {
          if (res.error !== null) {
            if (res.status === '404') {
              this.allDrugsCopy = this.allDrugsCopy.filter(d => d.drugId !== drugId);
              this.allDrugs = this.allDrugsCopy;

              this.appResponse.showResponse('Drugs is removed', 'success', 3);
              return;
            }
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }
          this.allDrugsCopy = this.allDrugsCopy.filter(d => d.drugId !== drugId);
          this.allDrugs = this.allDrugsCopy;
        });
      }
    });
  }

  private getAllDrugs() {
    this.pharmacyService.getAllDrugs().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.allDrugs = res.result.allDrugs;
      this.allDrugsCopy = this.allDrugs;
    });
  }

  edit(drugId) {
    if (drugId !== null) {
      this.router.navigate([pharmacyRoutes.updateDrug, {drugId}]);
    }
  }
}
