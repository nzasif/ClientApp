import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortPatName'
})
export class ShortPatNamePipe implements PipeTransform {

  transform(name: string): string {

    if (name.length <= 15) {
      return name;
    }

    const n = name.split(' ', 2);

    if ((n[0] + n[1]).length > 15) {
      return n[0];
    }

    return (n[0] + ' ' + n[1]);
  }
}
