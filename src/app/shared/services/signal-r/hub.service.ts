import { Injectable } from '@angular/core';
import * as signalR from '@aspnet/signalr';
import { apiBaseUrl } from '../../server-constants/server-routes';
import { IdentityStoreService } from 'src/app/auth/services/identity-store.service';
import { IHubNotification } from '../../Interfaces/signalr-interfaces';

@Injectable({
  providedIn: 'root'
})
export class HubService {

  private hubCon: signalR.HubConnection;
  private hubUrl = 'hub';

  private retryCount = 3;
  private counter = 0;
  private retryInterval = 1000;

  constructor(private identityStore: IdentityStoreService) {
    if (this.hubCon === undefined) {
      this.buildConnection();
    }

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
  }

  getHubCon(): signalR.HubConnection {
    this.buildConnection();
    return this.hubCon;
  }

  async invokeHubMethod(notification: IHubNotification, hubMethodName = 'send') {

    return this.hubCon.invoke(hubMethodName, notification)
    .then(() => {
      console.log('invoked');
      this.counter = 0;
      return Promise.resolve('invoked');
    })
    .catch(er => {
      console.log(er);
      console.log(`now retrying for ${this.retryCount} times each after 1s`);

      this.counter++;

      if (this.counter <= this.retryCount) {
        setTimeout(() => {
          this.invokeHubMethod(notification);
        }, this.retryInterval);
      } else {
        return Promise.reject(er);
      }
    });
  }

  private buildConnection() {
    this.hubCon = new signalR.HubConnectionBuilder()
    .withUrl(apiBaseUrl + 'hub', {accessTokenFactory: () => this.identityStore.getToken()})
    .build();
  }
}
