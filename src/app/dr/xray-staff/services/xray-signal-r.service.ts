import { Injectable } from '@angular/core';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { IdentityStoreService } from 'src/app/auth/services/identity-store.service';
import { IHubNotification } from 'src/app/shared/Interfaces/signalr-interfaces';
import { drMethodNames, onMethodNames } from '../constants';
import { Subject } from 'rxjs';
import { hubMethodNames } from 'src/app/shared/server-constants/signalr-constants';
import * as signalR from '@aspnet/signalr';
import { XrayStaffService } from './xray-staff.service';
import { UpdateXrayStaffModel } from '../models/xray-staff-models';

@Injectable({
  providedIn: 'root'
})
export class XraySignalRService {

  private hubCon: signalR.HubConnection;

  constructor(
    private hubService: HubService,
    private identityStore: IdentityStoreService,
    private xrayService: XrayStaffService
  ) {
    this.hubCon = hubService.getHubCon();
  }

  // new labTest referred by Dr.
  xrayStatusUpdateSubject = new Subject<string>();

  // when staff submit result
  updateDrLab(xrayId: string) {
    const id = this.identityStore.getStaffDrUserId();
    const notification: IHubNotification = {
      receiversIds: [id],
      clientMethodName: drMethodNames.updateDrXray,
      data: {
        xrayId
      }
    };

    this.hubService.invokeHubMethod(notification, hubMethodNames.send);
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
      onMethodNames.updateReferredXray,
      (data) => this.updateReferredXray(data)
      );
  }

  private updateReferredXray(data: UpdateXrayStaffModel) {
    console.log('notification from dr');
    this.xrayService.updateXrayStaff(data);
  }
}
