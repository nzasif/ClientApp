export interface Prescription {
    reportId: string;
    reportDateObj?: Date;
    reportDate: string;
    pracTimeName: string;
    patName: string;
    guardianName: string;
    address: string;
    phoneNubmer: string;
    profilePicUri: string;

    patDrugs: PatDrugModel[];
    drugsPrice: number;
}

export interface PatDrugModel {
    patDrugId: string;
    patDrugName: string;
    patDrugTime: string;
    patDrugDosage: string;
    patDrugInstruction: string;
    drugGivenQuantity: string;
}

export interface UpdatePharmacyModel {
    reportId: string;
    isRemoved: boolean;
}
