export interface IChangeAppointmentStatus {
    appointId: string;
    appointStatus: string;
}

export interface IReportIdInserted {
    patReportId: string;
    appointId: string;
}

export interface IPatDetail {
    patId: string;
    appointId: string;
    patName: string;
    patAddress: string;
    patAge: number;
    patGender: string;
    patPhoneNumber: string;
    profilePicUri: string;
}
