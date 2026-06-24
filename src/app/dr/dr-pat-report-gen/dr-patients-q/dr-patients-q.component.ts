import { ChangeDetectionStrategy, Component, ViewChild, OnInit } from '@angular/core';
import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { AppointmentViewModel } from '../../assistant/models/appointments-models';
import { AppointmentService } from '../../assistant/services/appointment.service';
import { DrPracTimeService } from '../../assistant/services/dr-prac-time.service';
import { LabService } from '../../services/lab.service';
import { XrayService } from '../../services/xray.service';
import { DrPracTimeViewModel } from '../../assistant/models/clinic-detail-models';
import { DrSignalRService } from '../../services/signal-r/dr-signal-r.service';
import { assistantRoutes } from '../../assistant/constants';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-patients-q',
  templateUrl: './dr-patients-q.component.html',
  styleUrls: ['./dr-patients-q.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrPatientsQComponent implements OnInit {

  inProcess = false;

  @ViewChild(CdkVirtualScrollViewport, {static: false}) viewPort: CdkVirtualScrollViewport;

  todayTimeAppointments: AppointmentViewModel[] = [];
  drPracTimes: DrPracTimeViewModel[] = [];
  currentDrPracTimeName: string = null;

  // for applying css class to a the selected element
  currentIndex;

  appointViewRoute = assistantRoutes.viewAppointDetail;

  constructor(
    private appointmentService: AppointmentService,
    private drPracTimeService: DrPracTimeService,
    private labService: LabService,
    private xrayService: XrayService,
    private drSignalR: DrSignalRService,
    private appResponse: AppService
  ) { }

  ngOnInit(): void {
    this.drPracTimeService.getDrPracTimes().subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        this.drPracTimes =  null;
        return;
      }

      this.drPracTimes = res.result.drPracTimes;
      this.currentDrPracTimeName = sessionStorage.getItem('pract-time');

      if (this.currentDrPracTimeName === null) {
        this.currentDrPracTimeName = this.drPracTimes[0].drPracTimeName;
        console.log(this.currentDrPracTimeName);
      }
      console.log(this.currentDrPracTimeName);

      this.resetTodayTimeAppointments();
    });

    // if one report is submitted then next appointment will be auto called
    // so crrent appoint is changed and its state also changed
    // so patientQ must also update
    // this.appointmentService.currentAppointmentSubject.subscribe(ap => {
    //   const index = this.todayTimeAppointments.findIndex(appoint => appoint.appointId === ap.appointId);
    //   this.scrollToIndex(index);
    // });

    this.appointmentService.appointmentStatusChangeSubject.subscribe(changedAppointment => {
      this.todayTimeAppointments.forEach(ap => {
        if (ap.appointId === changedAppointment.appointId) {
          ap.appointStatus = changedAppointment.appointStatus;
          return;
        }
      });

      this.forcedUpdateViewPort();
      // this.todayTimeAppointments = [...this.todayTimeAppointments];

      // update assistant
      this.drSignalR.updateAssistantStaff(changedAppointment.appointId, changedAppointment.appointStatus);
      this.appointmentService.getAllPatIds().then(patIds => {
        this.drSignalR.updatePatient(changedAppointment.appointId, changedAppointment.appointStatus, patIds);
      });
    });

    this.appointmentService.reportIdInsertedSubject.subscribe(ap => {
      this.todayTimeAppointments.forEach(appoint => {
        if (appoint.appointId === ap.appointId) {
          appoint.reportId = ap.patReportId;
          return;
        }
      });
      this.forcedUpdateViewPort();
    });

    this.labService.labStatusChangeSubject.subscribe(lab => {
      // first change in localStorage
      this.appointmentService.changeAppointmentLabStatus(lab.patReportId, lab.status);

      // now in this component to update ui
      this.todayTimeAppointments.forEach(appoint => {
        if (appoint.reportId === lab.patReportId) {
          appoint.labStatus = lab.status;
          return;
        }
        console.log(appoint.reportId);
      });
      console.log(lab);

      this.forcedUpdateViewPort();
      // this.todayTimeAppointments = [...this.todayTimeAppointments];
    });

    this.xrayService.xrayStatusChangeSubject.subscribe(x => {
      // first change in localStorage
      this.appointmentService.changeAppointmentXrayStatus(x.patReportId, x.status);

      // now in this component to update ui
      this.todayTimeAppointments.forEach(appoint => {
        if (appoint.reportId === x.patReportId) {
          appoint.xrayStatus = x.status;
          return;
        }
      });

      this.forcedUpdateViewPort();
    });
  }

  // search appointment by pat. name in the Q.
  filter(value = '') {
    if (value === '' || this.todayTimeAppointments === null) {
      return;
    }

    const i = this.todayTimeAppointments.findIndex(
      ap => ap.patName.toLowerCase().includes(value.toLowerCase()));

    if (i > -1) {
      this.scrollToIndex(i);
      this.currentIndex = i;
    }
  }

  appointmentClicked(appointId, i) {
    // in case if there is already an appointment with current status,
    // and then dr click on another appointment in the Q,
    // without making report for it (e.g. mark it as done) or manually send it to waiting;
    // .. if dr want to make it pending again, then click on it
    // .. and cancel its report in report component...
    // so the existing current will be change to waiting
    const selectedAppointment = this.todayTimeAppointments.find(ap => ap.appointId === appointId);

    if (selectedAppointment.appointStatus === 'current') {
      // no need to do any thing
      return;
    }

    // if there is any current send them to waiting
    const prevCurrentAppoint = this.todayTimeAppointments.find(ap => ap.appointStatus === 'current');
    if ( prevCurrentAppoint !== undefined ) {
      this.appointmentService.changeAppointmentStatus(prevCurrentAppoint.appointId, 'waiting').subscribe(res => {
        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 4);
          return;
        }
        console.log('prev ap to waiting => ', prevCurrentAppoint.appointId);
      }); // setting current to waiting
    }

    // only pending appointments and waiting appointment can move from pending to current
    // not done...
    if ( selectedAppointment.appointStatus !== 'done') {
      // this method also 'next' the appointmetnStatusChangeSubject;
      this.appointmentService.changeAppointmentStatus(appointId, 'current').subscribe(res => {
        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 4);
          return;
        }
        console.log('selected ap to current => ', selectedAppointment.appointId);
        // to bring the selected appointment to the report component
        // it is NOT changing the status...
      }); // setting selectd to current
    }

    // the follwing two lines, just bring the current appoint to view
    this.appointmentService.currentAppointmentSubject.next(selectedAppointment);
    this.scrollToIndex(i);
  }

  resetTodayTimeAppointments(isFromServer = false) {
    if (this.currentDrPracTimeName === null) {
      return;
    }

    sessionStorage.setItem('pract-time', this.currentDrPracTimeName);

    this.inProcess = true;

    this.appointmentService.getTodayAppointments(this.currentDrPracTimeName, isFromServer).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        //
        this.appResponse.showResponse(res.error.message, 'error', 5);
        this.todayTimeAppointments = [];
        this.forcedUpdateViewPort();
        return;
      }

      this.todayTimeAppointments = res.result.todayAppoints;
      // bring the current appoint to focus
      const currentApp = this.todayTimeAppointments.find(ap => ap.appointStatus === 'current');

      if (currentApp !== undefined) {
        // also scroll to this
        const i = this.todayTimeAppointments.findIndex(ap => ap.appointId === currentApp.appointId);
        setTimeout(() => {
          this.appointmentService.currentAppointmentSubject.next(currentApp);
          this.scrollToIndex(i);
        }, 600);
      }

      // to refresh the viewport
      this.forcedUpdateViewPort();
    });
  }

  private forcedUpdateViewPort() {
    // this.todayTimeAppointments = [...this.todayTimeAppointments];
    this.viewPort.setRenderedRange({start: 0, end: this.viewPort.getRenderedRange().end + 1});
    this.viewPort.checkViewportSize();
  }

  private scrollToIndex(index: number) {
    if (index > -1) {
      this.viewPort.scrollToIndex(index, 'smooth');
      this.currentIndex = index;
    }
  }
}
