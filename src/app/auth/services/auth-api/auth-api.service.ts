import { Injectable } from '@angular/core';
import { Observable, of, scheduled } from 'rxjs';
import { delay, catchError, map } from 'rxjs/operators';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { apiBaseUrl } from '../../../shared/server-constants/server-routes';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { errorTypes } from 'src/app/shared/server-constants/error-types';

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {

  constructor(private http: HttpClient) { }

  reqHeader = new HttpHeaders({'No-Auth': 'True', 'Access-Control-Allow-Origin': '*'});

  doAuthPost(route: string, data: any): Observable<IServerResponse> {
    return this.http.post(apiBaseUrl + route, data, { headers: this.reqHeader })
      .pipe(
        // if no server error occured, or 400 (BadRequest()),
        // server return this => {response: {status:'', result: {}, error: {},}}
        // ----this is assigned to resp (for example),
        // I map this to this => myResponse = resp.response
        // the inner response obj is compatible with my one.
        map((resp: any): IServerResponse => {
          // map, give you a chance to run a method on the obserble nexting values,
          // before it next them., e.g you can preprocess the nexting values...
          // ---------------
          // 'map' gets the data that observable nexting, not the observable
          // after maping it returns the data, that origional observable has to
          // next, not another observable, the outer obsrble type and
          // and the return type of map must be same.
          return resp.response;
        }),
        catchError(this.handleError())
      );
  }

  doAuthGet(route: string): Observable<IServerResponse> {
    return this.http.get(apiBaseUrl + route, { headers: this.reqHeader })
      .pipe(
        // if no server error occured, or 400 (BadRequest()),
        // server return this => {response: {status:'', result: {}, error: {},}}
        // ----this is assigned to resp (for example),
        // I map this to this => myResponse = resp.response
        // the inner response obj is compatible with my one.
        map((resp: any): IServerResponse => {
          // map, give you a chance to run a method on the obserble nexting values,
          // before it next them., e.g you can preprocess the nexting values...
          // ---------------
          // 'map' gets the data that observable nexting, not the observable
          // after maping it returns the data, that origional observable has to
          // next, not another observable, the outer obsrble type and
          // and the return type of map must be same.
          return resp.response;
        }),
        catchError(this.handleError())
      );
  }

  private handleError() {
    return (httpRes: any): Observable<IServerResponse> => {

      const error = httpRes.error;

      if (error.response !== undefined) {
        // this is my error
        const response = error.response;

        console.log(error.response);

        return new Observable<IServerResponse>(sub => {
          sub.next({
            status: response.status,
            result: response.result,
            error: {type: response.error.type, message: response.error.message}
          });

          sub.complete();
        });
      }

      // all errors are stored here
      const errors = error.errors;

      // this is the server own error
      return new Observable<IServerResponse>(sub => {
        sub.next({
          status: error.status,
          error: {type: errorTypes.ServerError, message: error.title},
          result: null
        });

        sub.complete();
      });
    };
  }
}
