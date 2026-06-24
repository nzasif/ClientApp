export interface PaymentViewModel {
    patName: string;
    guardianName: string;
    address: string;
    phoneNubmer: string;
    profilePicUri: string;

    paymentId: string;
    drugsPrice: number;
    labFee: number;
    xrayFee: number;
    drugsExpenditure: number;
    labExpenditure: number;
    drFee: number;
    totalAmount: number;
    paymentDate: string;
    drPracTimeName: string;
    paid: boolean;
}

// used with signalr
export interface UpdateAccountantModel {
    paymentId: string;
    isRemoved: boolean;
}

export interface DrPaymentViewModel {
    paymentId: string;
    drugsPrice: number;
    labFee: number;
    xrayFee: number;
    drugsExpenditure: number;
    labExpenditure: number;
    drFee: number;
    totalAmount: number;
    paymentDate: string;
    paid: boolean;
}