// labtestresult will determine whether
// it is submitted or still in refer(pending)
export interface LabTestViewModel {
    labTestId: string;
    labTestName: string;
    labTestResult: string;
    labTestFee: number;
    attachmentUri: string;
    patReportId: string;
    labTestReferDateTime: string;
    labTestSubmitDateTime: string;
}

export interface LabTestReferModel {
    labTestName: string;
    patReportId: string;
}

// No update for refering, if you do error
// delete it add another one
// export interface LabTestReferUpdateModel {
//     LabTestId: string;
//     LabTestName: string;
// }
