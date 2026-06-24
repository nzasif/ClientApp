// to manipulate patDrugs on the client
export interface PatDrugs {
    patReportId: string;
    patDrugViewModel: PatDrugViewModel[];
}

export interface PatDrugViewModel {
    patDrugId: string;
    patDrugName: string;
    patDrugTime: string;
    patDrugDosage: string;
    patDrugInstruction: string;
    drugGivenQuantity: number;
    patReportId: string;
}

export interface PatDrugCreateModel {
    patDrugName: string;
    patDrugTime: string;
    patDrugDosage: string;
    patDrugInstruction: string;
    drugGivenQuantity: number;
    patReportId: string;
}

export interface PatDrugUpdateModel {
    patDrugId: string;
    patDrugName: string;
    patDrugTime: string;
    patDrugDosage: string;
    patDrugInstruction: string;
    drugGivenQuantity: number;
    patReportId: string;
}
