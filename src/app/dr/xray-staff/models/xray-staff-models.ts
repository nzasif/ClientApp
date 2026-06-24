// same for update
export interface XraySubmitModel {
    xrayId: string;
    xrayResult: string;
    xrayFee: number;
    attachmentFile: File;
    patReportId: string;
}

export interface ReferredXrayViewModel {
    patName: string;
    patProfilePicUri: string;
    guardianName: string;
    patPhoneNumber: string;
    xrayId: string;
    xrayName: string;
    xrayType: string;
    xrayReferredDateTime: string;
    xraySubmitDateTime: string;
    patReportId: string;
    //
    xrayResult: string;
    xrayFee: number;
    attachmentUri: string;
}

export interface UpdateXrayStaffModel {
    xrayId: string;
    reportId: string;
    isRemoved: boolean;
    isRemovedAll: boolean;
}
