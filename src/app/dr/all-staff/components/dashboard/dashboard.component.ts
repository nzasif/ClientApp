import { Component, OnInit } from '@angular/core';
import { IHeaderMenuType, INavLink } from 'src/app/shared/interfaces/dashboard-header-interfaces';
import { drRoutes } from 'src/app/dr/constants';
import { assistantRoutes } from 'src/app/dr/assistant/constants';
import { pharmacyRoutes } from 'src/app/dr/pharmacy/constants';
import { StaffInfoService } from '../../services/staff-info.service';
import { roles } from 'src/app/auth/auth-constants';
import { labStaffRoutes } from 'src/app/dr/lab-staff/constants';
import { xrayStaffRoutes } from 'src/app/dr/xray-staff/constants';
import { accountantRoutes } from 'src/app/dr/accountant/constants';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  assistantRoute: string = null;
  labRoute: string = null;
  xrayRoute: string = null;
  pharmacyRoute: string = null;
  accountantRoute: string = null;

  constructor(
    private staffInfo: StaffInfoService
  ) { }

  headerTitle = 'Cloud Clinic';

  ngOnInit(): void {
    const staffRoles = this.staffInfo.getStaffRoles();

    if (staffRoles.includes(roles.DrAssistantRole)) {
      this.assistantRoute = assistantRoutes.assistDashboard;
    }

    if (staffRoles.includes(roles.DrLabStaffRole)) {
      this.labRoute = labStaffRoutes.manageLabTests;
    }

    if (staffRoles.includes(roles.DrXrayStaffRole)) {
      this.xrayRoute = xrayStaffRoutes.manageXrays;
    }

    if (staffRoles.includes(roles.DrPharmacyStaffRole)) {
      this.pharmacyRoute = pharmacyRoutes.dashboard;
    }

    if (staffRoles.includes(roles.DrAccountantRole)) {
      this.accountantRoute = accountantRoutes.viewPaymentsRoute;
    }
  }
}
