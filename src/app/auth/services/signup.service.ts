import { Injectable } from '@angular/core';
import { AuthApiService } from './auth-api/auth-api.service';
import { Router } from '@angular/router';
import { SignupModel } from '../models/signup-model';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { authApiRoutes } from 'src/app/shared/server-constants/server-routes';
import { IdentityStoreService } from './identity-store.service';

@Injectable({
  providedIn: 'root'
})
export class SignupService {

  constructor(
    private authApiService: AuthApiService,
    private identityStore: IdentityStoreService,
    private router: Router
    ) { }

  redirectUrl = null;

  signupUser(userData: SignupModel): Observable<IServerResponse> {
    return this.authApiService.doAuthPost(authApiRoutes.SigupRoute, userData);
  }
}
