import { Component } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'client-one';

  constructor(
    private spinner: NgxSpinnerService
  ) {
    spinner.show('main');

    setTimeout(() => {
      spinner.hide('main');
    }, 4000);
  }
}
