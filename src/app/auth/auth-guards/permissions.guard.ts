import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { LoginService } from '../services/login.service';
import { homeRoutes } from 'src/app/home/constants';

@Injectable({
  providedIn: 'root'
})
export class PermissionsGuard implements CanActivate {

  constructor(
    private loginService: LoginService,
    private router: Router
  ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> {
      const role = next.data.role as string;

      const result = this.loginService.isInRole(role);

      if (result === false) {
        this.router.navigate([homeRoutes.accessDeniedUrl]);
      }

      return of(result);
  }
}
