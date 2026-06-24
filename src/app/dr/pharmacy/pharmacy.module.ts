import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PharmacyRoutingModule } from './pharmacy-routing.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatModule } from 'src/app/mat/mat.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ListDrugsComponent } from './components/list-drugs/list-drugs.component';
import { AddDrugComponent } from './components/add-drug/add-drug.component';
import { UpdateDrugComponent } from './components/update-drug/update-drug.component';
import { ViewPrescriptionComponent } from './components/view-prescription/view-prescription.component';

@NgModule({
  declarations: [
    DashboardComponent,
    ListDrugsComponent,
    AddDrugComponent,
    UpdateDrugComponent,
    ViewPrescriptionComponent
  ],
  imports: [
    CommonModule,
    FlexLayoutModule,
    PharmacyRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatModule,
    SharedModule
  ],
})
export class PharmacyModule { }
