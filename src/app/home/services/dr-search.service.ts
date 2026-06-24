import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DrSearchService {

  constructor(
    private api: ServerApiService
  ) { }

  searchDr(searchValue: string, searchFilter: string, cityName: string, offset: number): Observable<IServerResponse> {
    let route = '';
    switch (searchFilter) {
      case 'drName':
        route = apiRoutes.SearchDrByNameRoute;
        break;

      default:
        route = apiRoutes.SearchDrBySpecialtyRoute;
        break;
    }

    route += `?${searchFilter}=${searchValue}&cityName=${cityName}&offset=${offset}`;

    return this.api.doGet(route, false).pipe(
      tap(res => {
        // when user came back from details view to search view
        if (res.error === null) {
          sessionStorage.setItem('drsSearchResults', JSON.stringify(res.result.drsSearchResults));
        }
      })
    );
  }

  getDrDetail(drId: string) {
    return this.api.doGet(apiRoutes.GetDrDetailsRoute + '?drId=' + drId, false);
  }

  getTopDrs(top: number) {
    return this.api.doGet(apiRoutes.GetTopTenDrsRoute + '?top=' + top, false);
  }
}
