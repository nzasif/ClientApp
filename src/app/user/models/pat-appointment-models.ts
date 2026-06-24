// normal datetime formate(24hr): 2020-05-27T18:29:00.3921242+05:00
export interface AppointmentCreateModel {
    drId: string;
    appointDate: string;
    drPracTimeName: string;
    drPracStartTime: string;
    drPractEndTime: string;
}

export interface PatAppointmentDetailViewModel {
    appointId: string;
    drId: string;
    drName: string;
    drProfilePicUri: string;
    drSpecialty: string;
    drAddress: string;
    drAvgCheckTime: number;
    drPhoneNumber?: string;
    appointDate: string;
    appointCreateDate: string;
    drPracTimeName: string;
    drPracStartTime: string;
    drPracEndTime: string;
    appointSeqNo: string;
    appointStatus: string;
    appointRemainingTime: string;
}

export interface PatCurrentAppointmentModel {
    appointId: string;
    appointSeqNo: string;
    currentAppointSeqNo: string;
    remainingAppoints: string;
    status: string;
}

export interface TrackAppointmentModel {
    appointId: string;
    patName: string;
    status: string;
}

export interface IAppointStausChangeModel {
    appointId: string;
    status: string;
}
