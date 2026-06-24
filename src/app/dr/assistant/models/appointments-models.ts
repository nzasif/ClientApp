export interface AppointmentShortViewModel {
    appointId: string;
    patName: string;
    patId: string;
    appointDate: string;
    // new added
    drPracTimeName: string;
    appointSeqNo: number;
    appointStatus: string;
    appointCreateDate: string;
}

export interface AppointmentViewModel {
    appointId: string;
    patId: string;
    patName: string;
    patAddress: string;
    patDOB: number;
    // new added
    patGender: string;
    ///
    patPhoneNumber: string;
    profilePicUri: string;
    appointDate: string;
    appointCreateDate: string;
    drPracTimeName: string;
    drPracStartTime: string;
    drPracEndTime: string;
    appointSeqNo: number;
    appointStatus: string;
    isRejected: boolean;

    /// just added for UI; neither returned from server nor send to server
    reportId?: string;
    xrayStatus?: any;
    labStatus?: any;
}

export interface DrTotalAppointsViewModel {
    drPracTimeName: string;
    totalAppoints: number;
}

export const AppointStatus = {
    done: 'done',
    current: 'current',
    rejected: 'rejected',
    pending: 'pending',
    waiting: 'waiting',
};

