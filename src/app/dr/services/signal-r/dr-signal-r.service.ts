import { Injectable } from '@angular/core';
import { HubService } from 'src/app/shared/services/signal-r/hub.service';
import { DrStaffStoreService } from '../dr-local-storage/dr-staff-store.service';
import { roles } from 'src/app/auth/auth-constants';
import { IHubNotification } from 'src/app/shared/Interfaces/signalr-interfaces';
import { staffMethodNames, onMethodNames, patMethods } from '../../constants';
import { hubMethodNames } from 'src/app/shared/server-constants/signalr-constants';
import { LabService } from '../lab.service';
import { XrayService } from '../xray.service';
import * as signalR from '@aspnet/signalr';
import { StringDecoder } from 'string_decoder';

@Injectable({
  providedIn: 'root'
})
export class DrSignalRService {
  private hubCon: signalR.HubConnection;

  constructor(
    private hubService: HubService,
    private staffStore: DrStaffStoreService,
    private xrayService: XrayService,
    private labService: LabService,

  ) {
    this.hubCon = hubService.getHubCon();
  }

  updateAccountant(paymentId: string = null, isRemoved: boolean) {
    const ids = this.staffStore.getStaffIdsInRole(roles.DrAccountantRole);

    if (ids === null) {
      console.log('no acc staff added');
      return;
    }

    const notification: IHubNotification = {
      receiversIds: ids,
      clientMethodName: staffMethodNames.updatePayments,
      data: {
        paymentId,
        isRemoved
      }
    };

    this.hubService.invokeHubMethod(notification, hubMethodNames.send);
  }

  updateAssistantStaff(appointId: string = null, appointStatus: string) {
    const ids: string[] = this.staffStore.getStaffIdsInRole(roles.DrAssistantRole);

    if (ids === null) {
      console.log('no assistant staff added');
      return;
    }

    const notification: IHubNotification = {
      receiversIds: [ids[1]],
      clientMethodName: staffMethodNames.updateAppointmentStatus,
      data: {
        appointId,
        appointStatus
      }
    };

    this.hubService.invokeHubMethod(notification, hubMethodNames.send).catch(er => console.log(er));
  }

  updatePatient(appointId: string = null, appointStatus: string, patIds: string[]) {
    const notification: IHubNotification = {
      receiversIds: patIds,
      clientMethodName: patMethods.appointmentAlert,
      data: {
        appointId,
        appointStatus
      }
    };

    this.hubService.invokeHubMethod(notification, hubMethodNames.send).catch(er => console.log(er));
  }

  updateLabStaff(reportId: string = null, labTestId: string = null, isRemoved = false, isRemoveAll = false) {
    const ids = this.staffStore.getStaffIdsInRole(roles.DrLabStaffRole);

    if (ids === null) {
      console.log('no lab staff added');
      return;
    }
    const notification: IHubNotification = {
      receiversIds: ids,
      clientMethodName: staffMethodNames.updateReferredLabTest,
      data: {
        reportId,
        labTestId,
        isRemoved,
        isRemoveAll
      }
    };

    this.hubService.invokeHubMethod(notification, hubMethodNames.send);
  }

  updateXrayStaff(reportId: string = null, xrayId: string = null, isRemoved = false, isRemoveAll = false) {
    const ids = this.staffStore.getStaffIdsInRole(roles.DrXrayStaffRole);

    if (ids === null) {
      console.log('no xray staff added');
      return;
    }

    const notification: IHubNotification = {
      receiversIds: ids,
      clientMethodName: staffMethodNames.updateReferredXray,
      data: {
        reportId,
        xrayId,
        isRemoved,
        isRemoveAll
      }
    };
    console.log('xray staff update called');

    this.hubService.invokeHubMethod(notification, hubMethodNames.send);
  }

  updatePharmacyStaff(reportId: string = null, isRemoved: boolean) {
    const ids = this.staffStore.getStaffIdsInRole(roles.DrPharmacyStaffRole);

    if (ids === null) {
      console.log('no pahrmacy staff added');
      return;
    }

    const notification: IHubNotification = {
      receiversIds: ids,
      clientMethodName: staffMethodNames.updatePrescriptions,
      data: {
        reportId,
        isRemoved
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

    setTimeout(() => {
      this.hubCon.on(onMethodNames.updateDrLab, (data) => this.receiveLabStatusChange(data.labTestId));
      this.hubCon.on(onMethodNames.updateDrXray, (data) => this.receiveXrayStatusChange(data.xrayId));
      // this.hubCon.on('invoked', (data) => console.log('from hub'));
    }, 1000);
  }

  private receiveLabStatusChange(labTestId) {
    console.log('updateDr Called');
    // this.receiveLabStatusChangeSubject.next(reportId);
    // the below method also calls the above commented method
    // when retrieve data from server
    this.labService.getPatLabTestFromServer(labTestId).subscribe(res => {
      console.log(res.error);
    });
  }

  private receiveXrayStatusChange(xrayId) {
    console.log('updateDr Called');
    // this.receiveLabStatusChangeSubject.next(reportId);
    // the below method also calls the above commented method
    // when retrieve data from server
    this.xrayService.getXrayFromServer(xrayId).subscribe(res => {
      console.log(res.error);
    });
  }
}
