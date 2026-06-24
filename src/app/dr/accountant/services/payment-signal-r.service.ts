import { Injectable } from '@angular/core';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { IHubNotification } from 'src/app/shared/Interfaces/signalr-interfaces';
import { Subject } from 'rxjs';
import { IdentityStoreService } from 'src/app/auth/services/identity-store.service';
import { drMethodNames, onMethodNames } from '../constants';
import { hubMethodNames } from 'src/app/shared/server-constants/signalr-constants';
import { PaymentService } from './payment.service';
import { UpdateAccountantModel } from '../models/accountant-models';

@Injectable({
  providedIn: 'root'
})

export class PaymentSignalRService {

  private hubCon: signalR.HubConnection;

  constructor(
    private hubService: HubService,
    private identityStore: IdentityStoreService,
    private paymentService: PaymentService
  ) {
    this.hubCon = hubService.getHubCon();
  }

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
      onMethodNames.updatePayments,
      (data) => this.updatePayments(data)
      );
  }

  private updatePayments(data: UpdateAccountantModel) {
    console.log('notification from dr');
    this.paymentService.updateAccountantStaff(data);
  }
}
