export interface DrugViewModel {
    drugId: string;
    drugName: string;
    drugType: string;
    drugFormula: string;
    drugPurchasePrice: number;
    drugSalePrice: number;
    drugExpiryDate: string;
    drugCompany: string;
    drugAvailQuantity: number;
    drugWeight: string;
}

export interface DrugCreateModel {
    drugName: string;
    drugType: string;
    drugFormula: string;
    drugPurchasePrice: number;
    drugSalePrice: number;
    drugExpiryDate: string;
    drugCompany: string;
    drugAvailQuantity: number;
    drugWeight: string;
}

export interface DrugUpdateModel {
    drugId: string;
    drugName: string;
    drugType: string;
    drugFormula: string;
    drugPurchasePrice: number;
    drugSalePrice: number;
    drugExpiryDate: string;
    drugCompany: string;
    drugAvailQuantity: number;
    drugWeight: string;
}
