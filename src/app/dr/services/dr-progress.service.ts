import { Injectable } from '@angular/core';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  YearlyProgressViewModel,
  MonthlyTotalAppointments,
  MonthlyTotalDrFee,
  MonthlyTotalDrugsProfit,
  MonthlyTotalLabFee,
  MonthlyTotalVisits,
  MonthlyProgressViewModel,
  DailyTotalAppointments,
  DailyTotalDrFee,
  DailyTotalLabFee,
  DailyTotalDrugsProfit,
  DailyTotalVisits,
  MonthlyTotalXrayFee,
  DailyTotalXrayFee
} from '../models/dr-progress-models';

@Injectable({
  providedIn: 'root'
})
export class DrProgressService {

  constructor(
    private api: ServerApiService,
  ) { }

  getMonthlyProgress(year: number, month: number): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.ViewMonthlyProgressRoute + '?year=' + year + '&month=' + month, true).pipe(
      map(res => {
        if (res.error !== null) {
          return res;
        }
        const monthlyProgress = this.prepareMonthlyProgress(res.result.monthlyProgress);

        return {status: '200', error: null, result: {monthlyProgress}};
      })
    );
  }

  getYearlyProgress(year: number): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.ViewYearlyProgressRoute + '?year=' + year, true).pipe(
      map(res => {
        if (res.error !== null) {
          return res;
        }
        const yearlyProgress = this.prepareYearlyProgress(res.result.yearlyProgress);

        return {status: '200', error: null, result: {yearlyProgress}};
      })
    );
  }

  // as api gives only those days which has some data,
  // but for generating graph we need all 30/31 days (monthly progress)
  // so here we fill/create 30/31 days arrays (for monthly progress) with
  // recieved day and value
  // for yearly we fill 12 slots
  private prepareYearlyProgress(y: YearlyProgressViewModel): YearlyProgressViewModel {
    const totalAppoints: MonthlyTotalAppointments[] = [];
    const totalDrFee: MonthlyTotalDrFee[] = [];
    const totalLabFee: MonthlyTotalLabFee[] = [];
    const totalXrayFee: MonthlyTotalXrayFee[] = [];
    const totalDrugsProfit: MonthlyTotalDrugsProfit[] = [];
    const totalVisits: MonthlyTotalVisits[] = [];

    // init to fill all (12) slots
    for (let i = 1; i <= 12; i++) {
      totalAppoints.push({ monthOfYear: i, sum: 0 });
      totalDrFee.push({ monthOfYear: i, sum: 0 });
      totalLabFee.push({ monthOfYear: i, sum: 0 });
      totalXrayFee.push({ monthOfYear: i, sum: 0 });
      totalDrugsProfit.push({ monthOfYear: i, sum: 0 });
      totalVisits.push({ monthOfYear: i, sum: 0 });
    }

    if (y.totalAppointments !== null) {
      y.totalAppointments.forEach(ap => {
        // -1 as index start from 0 and month starts from 1
        // so m = 1, will go into 0 index
        totalAppoints[ap.monthOfYear - 1].sum = ap.sum;
      });
    }

    if (y.totalDrFee !== null) {
      y.totalDrFee.forEach(ap => {
        totalDrFee[ap.monthOfYear - 1].sum = ap.sum;
      });
    }

    if (y.totalDrugsProfit !== null) {
      y.totalDrugsProfit.forEach(ap => {
        totalDrugsProfit[ap.monthOfYear - 1].sum = ap.sum;
      });
    }

    if (y.totalLabFee !== null) {
      y.totalLabFee.forEach(ap => {
        totalLabFee[ap.monthOfYear - 1].sum = ap.sum;
      });
    }

    if (y.totalXrayFee !== null) {
      y.totalXrayFee.forEach(ap => {
        totalXrayFee[ap.monthOfYear - 1].sum = ap.sum;
      });
    }

    if (y.totalVisits !== null) {
      y.totalVisits.forEach(ap => {
        totalVisits[ap.monthOfYear - 1].sum = ap.sum;
      });
    }

    y.totalAppointments = totalAppoints;
    y.totalDrFee = totalDrFee;
    y.totalDrugsProfit = totalDrugsProfit;
    y.totalVisits = totalVisits;
    y.totalLabFee = totalLabFee;
    y.totalXrayFee = totalXrayFee;

    // now return this one
    return y;
  }

  private prepareMonthlyProgress(m: MonthlyProgressViewModel): MonthlyProgressViewModel {
    const totalAppoints: DailyTotalAppointments[] = [];
    const totalDrFee: DailyTotalDrFee[] = [];
    const totalDrugsProfit: DailyTotalDrugsProfit[] = [];
    const totalVisits: DailyTotalVisits[] = [];
    const totalLabFee: DailyTotalLabFee[] = [];
    const totalXrayFee: DailyTotalXrayFee[] = [];

    // init to fill all (31) slots
    for (let i = 1; i <= 31; i++) {
      totalAppoints.push({ dayOfMonth: i, sum: 0 });
      totalDrugsProfit.push({ dayOfMonth: i, sum: 0 });
      totalVisits.push({ dayOfMonth: i, sum: 0 });
      totalDrFee.push({ dayOfMonth: i, sum: 0 });
      totalLabFee.push({ dayOfMonth: i, sum: 0 });
      totalXrayFee.push({ dayOfMonth: i, sum: 0 });
    }

    // -1 as index start from 0 and day starts from 1
    // so d = 1, will go into 0 index
    if (m.totalAppointments !== null) {
      m.totalAppointments.forEach(ap => {
        totalAppoints[ap.dayOfMonth - 1].sum = ap.sum;
      });
    }

    if (m.totalDrFee !== null) {
      m.totalDrFee.forEach(ap => {
        totalDrFee[ap.dayOfMonth - 1].sum = ap.sum;
      });
    }

    if (m.totalDrugsProfit !== null) {
      m.totalDrugsProfit.forEach(ap => {
        totalDrugsProfit[ap.dayOfMonth - 1].sum = ap.sum;
      });
    }

    if (m.totalLabFee !== null) {
      m.totalLabFee.forEach(ap => {
        totalLabFee[ap.dayOfMonth - 1].sum = ap.sum;
      });
    }

    if (m.totalXrayFee !== null) {
      m.totalXrayFee.forEach(ap => {
        totalXrayFee[ap.dayOfMonth - 1].sum = ap.sum;
      });
    }

    if (m.totalVisits !== null) {
      m.totalVisits.forEach(ap => {
        totalVisits[ap.dayOfMonth - 1].sum = ap.sum;
      });
    }

    m.totalAppointments = totalAppoints;
    m.totalDrFee = totalDrFee;
    m.totalDrugsProfit = totalDrugsProfit;
    m.totalVisits = totalVisits;
    m.totalLabFee = totalLabFee;
    m.totalXrayFee = totalXrayFee;

    // now return this one
    return m;
  }
}
