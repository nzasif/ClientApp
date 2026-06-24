export interface ReferredLabTestViewModel {
    patName: string;
    guardianName: string;
    patProfilePicUri: string;
    patPhoneNumber: string;
    labTestId: string;
    labTestName: string;
    labTestSubmitDateTime: string;
    labTestReferredDateTime: string;
    patReportId: string;

    labTestResult: string;
    labTestFee: number;
    attachmentUri: string;
}

// used for booth submit and update
export interface LabTestSubmitModel {
    labTestId: string;
    labTestResult: string;
    labTestFee: number;
    attachmentFile: File;
    patReportId: string;
}

export interface UpdateLabStaffModel {
    labTestId: string;
    reportId: string;
    isRemoved: boolean;
    isRemovedAll: boolean;
}
