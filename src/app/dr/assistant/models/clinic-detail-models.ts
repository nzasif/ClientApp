
export interface DrPracTimeCreateModel {
    drPracTimeName: string;
    drPracStartTime: string;
    drPracEndTime: string;
    drMaxAppointments: number;
}

export interface DrPracTimeViewModel {
    drPracTimeId: string;
    drPracTimeName: string;
    drPracStartTime: string;
    drPracEndTime: string;
    drMaxAppointments: number;
}

export interface DrHolidayCreateModel {
    drHolidayName: string;
}

export interface DrHolidayUpdateModel {
    drHolidayId: string;
    drHolidayName: string;
}

export interface DrHolidayViewModel {
    drHolidayId: string;
    drHolidayName: string;
    entryDate: string;
}
