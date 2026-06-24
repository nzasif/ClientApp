import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthApiService } from './auth-api/auth-api.service';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { authApiRoutes, apiBaseUrl } from 'src/app/shared/server-constants/server-routes';

@Injectable({
  providedIn: 'root'
})
export class AccountConfirmationService {

  constructor(
    private authService: AuthApiService
  ) { }

  resendEmail(userId): Observable<IServerResponse> {
    const route = authApiRoutes.ResendConfirmEmailRoute + '?userId=' + userId;

    return this.authService.doAuthGet(route);
  }
}
