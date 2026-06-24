import { Injectable } from '@angular/core';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { Subject } from 'rxjs';
import { onMethodNames } from '../../constants';
import { DrSignalrReplyViewModel } from '../../models/pat-feedback-models';
import { PatFeedbackService } from '../pat-feedback.service';
import * as signalR from '@aspnet/signalr';

@Injectable({
  providedIn: 'root'
})
export class PatFeedbackSignalRService {
  private hubCon: signalR.HubConnection;

  constructor(
    private hubService: HubService,
    private patFeedback: PatFeedbackService,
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

    // this happen directyl from server when dr do reply
    this.hubCon.on(
      onMethodNames.receiveReply,
      (data) => {
        console.log(data);
        this.receiveReply(data.replyView);
      });
  }

  // send message notification is sent by the server to drSignalrClient
  // from server when new message is send by pat
  private receiveReply(replyView: DrSignalrReplyViewModel) {
    console.log('reply from dr');
    this.patFeedback.addDrReply(replyView);
  }
}
