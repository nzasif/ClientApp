import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AccountConfirmationService } from '../services/account-confirmation.service';
import { apiBaseUrl, authApiRoutes } from 'src/app/shared/server-constants/server-routes';

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.scss']
})
export class VerifyEmailComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private accountConfirmation: AccountConfirmationService
  ) { }

  // just for development
  confirmEmailLink: string = "";
  ////////

  resendEmailStatus: string = "";
  userId: string = "";
  code: string = "";

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      // this is for production
      // comes from login or signup componentsss
      this.userId = params.get('userId') || "";
      this.code = params.get('code') || "";

      // this only for development (for testing..)
      this.confirmEmailLink = apiBaseUrl + authApiRoutes.ConfirmEmailRoute + '?userId=' + this.userId + '&code=' + this.code;
    });
  }

  resendEmail() {
    this.accountConfirmation.resendEmail(this.userId).subscribe(v => {
      if (v.error !== null) {
        this.resendEmailStatus = 'status: ' + v.error.message;
        return;
      }

      this.confirmEmailLink =
      authApiRoutes.ConfirmEmailRoute + '?userId=' + this.userId + '&code=' + v.result.code;

      this.resendEmailStatus = 'status: email resent; ' + Math.random();
    });
  }

}
