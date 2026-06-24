import { PatDrugViewModel } from './pat-drug-models';
import { LabTestViewModel } from './lab-tests-models';
import { XrayViewModel } from './xray-models';

export interface InitReportViewModel {
  patReportId: string;
  patId: string;
  appointId: string;
  isPending: boolean;
  drPracTimeName?: string;
  visitId?: string;
  paymentId?: string;
}

// used for update too...
// as by clicking on one of the appointment
// the init patReport will be created (all parameters is send through query params)
// and the returned reportId is used for adding more stuff to report

// this is for; to store dr own diagnosisReport
// this could be only stored when report is done...
// use for server sending..
export interface PatReportCreateModel {
    patReportId: string;
    symptoms: string;
    diagnosis: string;
    remarks: string;
}

// use to view already generated reports
// as report could only be generated if it is no more pending
// e.g. no lab refer tests or xrays

// when new report is done(only done, not pending), then will be saved at server
// after that a view will be created' of type this model' to save locally
// the report date will be returned from the server
export interface PatReportViewModel {
    reportDate: string;
    appointId: string;
    patReportId: string;
    symptoms: string;
    diagnosis: string;
    remarks: string;
    drId: string;
    drName: string;
    drSpecialty: string;
    drAddress: string;
    // newly added
    drProfilePicUri?: string;
    drPhoneNumber?: string;
    drQualification?: string;
    /////
    // newly added
    drPracTimeName: string;
    patId: string;
    patName: string;
    patAddress: string;
    patAge: number;
    patGender: string;
    patDrugs: PatDrugViewModel[];
    patLabTests: LabTestViewModel[];
    patXrayView: XrayViewModel[];
}

export interface PatMedHistoryViewModel {
    reportId: string;
    patId: string;
    drName: string;
    drSpecialty: string;
    drAddress: string;
    diagnosis: string;
    reportDate: string;
    // only for client side
    isNotAvailable?: boolean;
}
