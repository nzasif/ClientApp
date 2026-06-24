import { Injectable } from '@angular/core';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { AppointmentService } from '../appointment.service';
import { onMethodNames, patMethods } from 'src/app/dr/constants';
import { Subject } from 'rxjs';
import { PatMessageModel } from 'src/app/user/models/pat-feedback-models';
import { DrMessageViewModel, DrSignalRMessageViewModel } from '../../models/dr-feedback-models';
import { IHubNotification } from 'src/app/shared/Interfaces/signalr-interfaces';
import { hubMethodNames } from 'src/app/shared/server-constants/signalr-constants';
import * as signalR from '@aspnet/signalr';

@Injectable({
  providedIn: 'root'
})
export class FeedbackSignalRService {
  private hubCon: signalR.HubConnection;

  constructor(
    private hubService: HubService,
    private appointService: AppointmentService
  ) {
    this.hubCon = hubService.getHubCon();
  }

  receiveMessageSubject = new Subject<string>();

  // reply is sent by server to pat
  // when dr do reply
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

    // auto called from server, not pat client
    this.hubCon.on(
      onMethodNames.receiveMessage,
      (data) => this.receiveMessage(data.messageId)
      );
  }

  private receiveMessage(messageId) {
    console.log('message from pat');
    this.receiveMessageSubject.next(messageId);
  }
}
