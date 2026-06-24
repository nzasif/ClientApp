import { Injectable } from '@angular/core';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { onMethodNames } from '../../constants';
import { Subject } from 'rxjs';
import { IAppointStausChangeModel } from '../../models/pat-appointment-models';
import * as signalR from '@aspnet/signalr';

@Injectable({
  providedIn: 'root'
})
export class USignalRService {
  private hubCon: signalR.HubConnection;

  constructor(
    private hubService: HubService,
  ) {
    this.hubCon = hubService.getHubCon();
  }

  appointStatusChangeSubject = new Subject<IAppointStausChangeModel>();

  async connectToHub() {
    if (this.hubCon.state === signalR.HubConnectionState.Disconnected) {
      this.hubCon.start()
      .then(() => console.log('connected'))
      .catch((er) => {
        console.log('failed trying agian; after 1 second. ' + er);

        setTimeout(() => {
          this.hubCon.start()
          .then(() => {
            console.log('connected at second try');
          })
          .catch((er2) => {
            console.log('failed at second try; ' + er2);
          });
        }, 1000); // setTimeout()

      });
    }

    this.hubCon.on(
      onMethodNames.appointmentAlert,
      (data) => this.updateAppointmentStatus(data.appointId, data.appointStatus)
      );
  }

  private updateAppointmentStatus(appointId: string, status: string) {
    console.log('notification from dr');
    this.appointStatusChangeSubject.next({appointId, status});
  }
}
