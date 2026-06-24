import { Injectable } from '@angular/core';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { IdentityStoreService } from 'src/app/auth/services/identity-store.service';
import { onMethodNames } from '../../constants';
import { AppointmentService } from '../appointment.service';
import * as signalR from '@aspnet/signalr';

@Injectable({
  providedIn: 'root'
})
export class AssistantSignalRService {
  private hubCon: signalR.HubConnection;

  constructor(
    private hubService: HubService,
    private identityStore: IdentityStoreService,
    private appointService: AppointmentService
  ) {
    this.hubCon = hubService.getHubCon();
  }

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
      onMethodNames.updateAppointmentStatus,
      (data) => this.updateAppointmentStatus(data.appointId, data.appointStatus)
      );
  }

  private updateAppointmentStatus(appointId: string, status: string) {
    console.log('notification from dr');
    this.appointService.changeAppointmentStatus(appointId, status).subscribe(() => {
      console.log('appoint staus changed by siganlr');
    });
  }
}
