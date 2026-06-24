import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { pharmacyComponentPaths } from './constants';
import { AddDrugComponent } from './components/add-drug/add-drug.component';
import { UpdateDrugComponent } from './components/update-drug/update-drug.component';
import { ListDrugsComponent } from './components/list-drugs/list-drugs.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { IdentityGuard } from 'src/app/auth/auth-guards/identity.guard';
import { PermissionsGuard } from 'src/app/auth/auth-guards/permissions.guard';
import { roles } from 'src/app/auth/auth-constants';
import { ViewPrescriptionComponent } from './components/view-prescription/view-prescription.component';


const routes: Routes = [
  {
    path: pharmacyComponentPaths.dashboardComponent,
    component: DashboardComponent,
    canActivate: [IdentityGuard, PermissionsGuard],
    data: {role: roles.DrAssistantRole},
    children: [
      {path: pharmacyComponentPaths.listDrugsComponent, component: ListDrugsComponent},
      {path: pharmacyComponentPaths.addDrugComponent, component: AddDrugComponent},
      {path: pharmacyComponentPaths.updateDrugComponent, component: UpdateDrugComponent},
      {path: pharmacyComponentPaths.viewPrescriptions, component: ViewPrescriptionComponent},
      {path: '**', component: ListDrugsComponent},
    ]
  }, {
    path: pharmacyComponentPaths.dashboardComponent,
    component: DashboardComponent,
    children: [
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PharmacyRoutingModule { }
