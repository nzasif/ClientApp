import { Injectable } from '@angular/core';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { IdentityStoreService } from 'src/app/auth/services/identity-store.service';
import { Subject } from 'rxjs';
import { IHubNotification } from 'src/app/shared/Interfaces/signalr-interfaces';
import { hubMethodNames } from 'src/app/shared/server-constants/signalr-constants';
import { onMethodNames } from '../constants';
import { UpdatePharmacyModel } from '../models/pat-prescription-models';
import { PharmacyService } from './pharmacy.service';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
  private hubCon: signalR.HubConnection;

  constructor(
    private hubService: HubService,
    private identityStore: IdentityStoreService,
    private pharmacy: PharmacyService
  ) {
    this.hubCon = hubService.getHubCon();
  }

  // new labTest referred by Dr.
  updatePrescriptionSubject = new Subject<string>();

  // // when staff submit result
  // updateDrLab(reportId: string) {
  //   const id = this.identityStore.getStaffDrUserId();
  //   const notification: IHubNotification = {
  //     receiversIds: [id],
  //     clientMethodName: drMethodNames.updateDr,
  //     data: {
  //       reportId
  //     }
  //   };

  //   this.hubService.invokeHubMethod(notification, hubMethodNames.send);
  // }

  async connectToHub() {
    if (this.hubCon.state === 0) {
      await this.hubCon.start();
    }

    this.hubCon.on(
      onMethodNames.updatePrescriptions,
      (data) => this.updatePrescriptions(data)
      );
  }

  private updatePrescriptions(data: UpdatePharmacyModel) {
    console.log('notification from dr');
    this.pharmacy.updatePharmacy(data);
  }
}
