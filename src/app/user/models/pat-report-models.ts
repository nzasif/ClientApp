export interface PatReportShortViewModel {
    reportId: string;
    reportDate: string;
    drName: string;
    drProfilePicUri: string;
    drSpecialty: string;
}

export interface PatReportViewModel {
    reportId: string;
    patName?: string;
    patGender?: string;
    patDOB?: string;
    drFullName: string;
    drProfilePicUri: string;
    drQualification: string;
    drSpecialty: string;
    drAddress: string;
    symptoms: string;
    diagnosis: string;
    remarks: string;
    reportDate: string;
    isVisible: boolean;

    patDrugs: PatDrugsViewModel[];
    patLabTests: PatLabTestsViewModel[];
    patXrays: PatXrayViewModel[];
}

export interface PatDrugsViewModel {
    drugName: string;
    patDrugTime: string;
    patDrugDosage: string;
    patDrugInstruction: string;
    drugGivenQuantity: string;
    drugType: string;
    drugFormula: string;
    drugExpiryDate: string;
}

export interface PatLabTestsViewModel {
    labTestName: string;
    labTestResult: string;
    attachmentUri: string;
}

export interface PatXrayViewModel {
    xrayName: string;
    xrayType: string;
    xrayResult: string;
    attachmentUri: string;
}

export interface PatPaymentViewModel {
    paymentId: string;
    drugsPrice: string;
    labFee: string;
    xrayFee: string;
    drFee: string;
    totalAmount: string;
    paymentDate: string;
    paid: string;
}
