//// init report create model
export interface IPatInitReport {
    patId: string;
    appointId: string;
    drPracTimeName: string;
}

export interface ICurrentReport {
    reportId: string;
    appointId: string;
}

export interface IReportStatusChange {
    reportId: string;
    isPending: boolean;
}

// newly add
// used for viewing and update
// and for localStorage
export interface IPatDiagnosisReport {
    patReportId: string;
    symptoms: string;
    diagnosis: string;
    remarks: string;
    isPending: boolean;
    reportDate: string;
    saveAtServer?: boolean;
}
