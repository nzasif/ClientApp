import { Component, OnInit } from '@angular/core';
import { AccountConfirmationService } from '../services/account-confirmation.service';
import { authApiRoutes } from 'src/app/shared/server-constants/server-routes';
import { ActivatedRoute } from '@angular/router';
import { authRoutes } from '../auth-constants';

@Component({
  selector: 'app-email-varificationn-failed',
  templateUrl: './email-varificationn-failed.component.html',
  styleUrls: ['./email-varificationn-failed.component.scss']
})
export class EmailVarificationnFailedComponent implements OnInit {

  constructor() { }

  loginRoute = authRoutes.loginRoute;

  ngOnInit(): void {
  }
}
