import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { IServerResponse } from '../../Interfaces/server-respose-interfaces';
import { apiBaseUrl } from '../../server-constants/server-routes';
import { errorTypes } from '../../server-constants/error-types';
import { IdentityStoreService } from 'src/app/auth/services/identity-store.service';
import { Router } from '@angular/router';
import { homeRoutes } from 'src/app/home/constants';

@Injectable({
  providedIn: 'root'
})
export class ServerApiService {

  constructor(
    private http: HttpClient,
    private identityService: IdentityStoreService,
    private router: Router
    ) { }

  doPost(route: string, data: any, isProtected: boolean): Observable<IServerResponse> {
    // setHeaders() return null, is auth-token is required but not found in localStorage.
    const reqHeader = this.setHeaders(isProtected);

    if (reqHeader === null) {
      return this.notLoggedinHandler();
    }

    return this.http.post(apiBaseUrl + route, data, { headers: reqHeader })
      .pipe(
        map((resp: any): IServerResponse => {
          this.lookForServerErrors(resp.response.status);
          return resp.response;
        }),
        catchError(this.handleError())
      );
  }

  doGet(route: string, isProtected: boolean): Observable<IServerResponse> {
    // setHeaders() return null, is auth-token is required but not found in localStorage.
    const reqHeader = this.setHeaders(isProtected);

    if (reqHeader === null) {
      return this.notLoggedinHandler();
    }

    return this.http.get(apiBaseUrl + route, { headers: reqHeader })
      .pipe(
        map((resp: any): IServerResponse => {
          this.lookForServerErrors(resp.response.status);
          return resp.response;
        }),
        catchError(this.handleError())
      );
  }

  doFileUpload(route: string, formDate: FormData, isProtected: boolean) {
    // setHeaders() return null, is auth-token is required but not found in localStorage.
    const reqHeader = this.setHeaders(isProtected);

    if (reqHeader === null) {
      return this.notLoggedinHandler();
    }

    return this.http.post(apiBaseUrl + route, formDate, { headers: reqHeader })
      .pipe(
        map((resp: any): IServerResponse => {
          this.lookForServerErrors(resp.response.status);
          return resp.response;
        }),
        catchError(this.handleError())
      );
  }

  private lookForServerErrors(status) {
    switch (status) {
      case '401':
        this.router.navigate([homeRoutes.accessDeniedUrl]);
        break;

      case '403':
        this.router.navigate([homeRoutes.accessDeniedUrl]);
        break;
    }
  }

  private setHeaders(isProtected: boolean): null | HttpHeaders {
    if (isProtected) {
      const token = this.identityService.getToken();

      if (token === null) {
        return null;
      }

      return new HttpHeaders({ Authorization: 'Bearer ' + token });
    }
    return new HttpHeaders({'No-Auth': 'True'});
  }

  // if token not found in localstorage then this will be called
  private notLoggedinHandler(): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      sub.next({status: '401',
        error: {type: errorTypes.ServerError, message: 'Your are not logged in.'},
        result: null});
      sub.complete();
    });
  }

  private handleError() {
    return (httpRes: any): Observable<IServerResponse> => {
      console.log(httpRes);

      const error = httpRes.error;

      if (error !== null && error !== undefined) {
        if (error.response !== undefined ) {
          // this is my error
          const response = error.response;

          return new Observable<IServerResponse>(sub => {
            sub.next({
              status: response.status,
              result: response.result,
              error: {type: response.error.type, message: response.error.message}
            });

            sub.complete();
          });
        }

      } else {
        // this is the server own error
        return new Observable<IServerResponse>(sub => {
          const online = navigator.onLine;
          let message = 'Unknown error occured on the server, ';
          message += (online) ? 'try refresh the page' : 'are you offline?';
          sub.next({
            status: (online) ? 'unknown' : 'offline',
            error: {type: errorTypes.ServerError, message},
            result: null
          });

          sub.complete();
        });
      }
    };
  }
}
