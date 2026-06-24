import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DateTimeService {

  constructor() { }

  // server dateTime formate:> 2020-05-27T18:29:00.376+05:00

  /**
   * convert js date (string) to cs date (string)
   */
  formateCSDate(dateString: string): string {
    const dateNumber = Date.parse(dateString);

    if (isNaN(dateNumber)) {
      return null;
    }

    const dateObj = new Date(dateNumber);

    const date = dateObj.getDate();
    // js month is 0-11
    const month = dateObj.getMonth() + 1;
    const year = dateObj.getFullYear();

    let formatedDate = year.toString() + '-';

    (month < 10 ? formatedDate += '0' + month.toString() + '-' : formatedDate += month.toString() + '-');

    (date < 10 ? formatedDate += '0' + date.toString() : formatedDate += date.toString());

    formatedDate += 'T00:00:00.0+05:00';
    return formatedDate;
  }

  // take 24hr formate e.g. 23:54
  formateCSTime(time: string): string {
    console.log(time);
    return '1999-12-31T' + time + ':00.0+05:00';
  }

  // take 24hr formate e.g. 23:54
  formateAsShortTime(timeString: string): string {
    const timeArray = timeString.split(':');
    // 24 hr fomate
    let hr = Number(timeArray[0]);

    let pmOram = 'AM';

    if (hr >= 12 && hr !== 0) {
      pmOram = 'PM';
    }

    hr = hr % 12;

    return hr.toString() + ':' + timeArray[1] + ' ' + pmOram;
  }

  // take cs .ToShortTimeString() formate e.g. 02:54 PM
  formateCSShortTimeAsCSTime(timeString: string): string {
    const timeArray = timeString.split(':');
    // 24 hr fomate
    let hr = Number(timeArray[0]);
    const m = timeArray[1].replace('AM', '').replace('PM', '').replace(' ', '');

    if (timeString.includes('PM')) {
      if (hr !== 12) {
        hr += 12;
      }
    }

    if (timeString.includes('AM')) {
      if (hr === 12) {
        hr = 0;
      }
    }

    let hrStr = hr.toString();

    if (hr === 0) {
      hrStr = '00';
    }

    if (hr < 10) {
      hrStr = '0' + hr.toString();
    }

    return '2000-01-01T' + hrStr + ':' + m + ':00.0+05:00';
  }

  formateJsDate(date: string): Date {
    const dateArray = date.split('T')[0].split('-');

    const jsDate = new Date();

    jsDate.setFullYear(Number(dateArray[0]));
    jsDate.setMonth(Number(dateArray[1]));
    jsDate.setDate(Number(dateArray[2]));

    return jsDate;
  }
}
