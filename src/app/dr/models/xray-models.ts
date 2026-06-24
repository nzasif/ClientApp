export interface XrayViewModel {
    xrayId: string;
    xrayName: string;
    xrayType: string;
    xrayResult: string;
    xrayFee: number;
    attachmentUri: string;
    xrayReferredDateTime: string;
    xraySubmitDateTime: string;
    patReportId: string;
}

export interface XrayReferModel {
    xrayName: string;
    xrayType: string;
    patReportId: string;
}
