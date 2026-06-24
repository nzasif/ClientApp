import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { LoginService } from '../services/login.service';
import { IdentityStoreService } from '../services/identity-store.service';
import { authRoutes } from '../auth-constants';

@Injectable({
  providedIn: 'root'
})
export class IdentityGuard implements CanActivate {

  constructor(
    private loginService: LoginService,
    private router: Router
    ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> {
      if (this.loginService.isLoggedIn()) {
        return of(true);
      }

      this.loginService.redirectUrl = state.url;

      this.router.navigate([authRoutes.loginRoute]);

      return of(false);
  }
}
