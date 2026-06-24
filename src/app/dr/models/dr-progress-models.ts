export interface VisitViewModel {
    visitDate: string;
    visitsList: VisitView[];
}

export interface VisitView {
    visitId: string;
    patId: string;
    patReportId: string;
    appointId: string;
    drPracTimeName: string;
    paymentId: string;
    visitDate: string;

    patName: string;
    patProfilePicUri: string;
}

export interface MonthlyProgressViewModel {
    month: number;
    totalAppointments: DailyTotalAppointments[];
    totalVisits: DailyTotalVisits[];
    totalDrugsProfit: DailyTotalDrugsProfit[];
    totalDrFee: DailyTotalDrFee[];
    totalLabFee: DailyTotalLabFee[];
    totalXrayFee: DailyTotalXrayFee[];
}

export interface DailyTotalAppointments {
    dayOfMonth: number;
    sum: number;
}

export interface DailyTotalVisits {
    dayOfMonth: number;
    sum: number;
}

export interface DailyTotalDrugsProfit {
    dayOfMonth: number;
    sum: number;
}

export interface DailyTotalDrFee {
    dayOfMonth: number;
    sum: number;
}

export interface DailyTotalLabFee {
    dayOfMonth: number;
    sum: number;
}

export interface DailyTotalXrayFee {
    dayOfMonth: number;
    sum: number;
}

/// for yearly progress
export interface YearlyProgressViewModel {
    year: number;
    totalAppointments: MonthlyTotalAppointments[];
    totalVisits: MonthlyTotalVisits[];
    totalDrugsProfit: MonthlyTotalDrugsProfit[];
    totalLabFee: MonthlyTotalLabFee[];
    totalDrFee: MonthlyTotalDrFee[];
    totalXrayFee: MonthlyTotalXrayFee[];
}

export interface MonthlyTotalAppointments {
    monthOfYear: number;
    sum: number;
}

export interface MonthlyTotalVisits {
    monthOfYear: number;
    sum: number;
}

export interface MonthlyTotalDrugsProfit {
    monthOfYear: number;
    sum: number;
}

export interface MonthlyTotalDrFee {
    monthOfYear: number;
    sum: number;
}

export interface MonthlyTotalLabFee {
    monthOfYear: number;
    sum: number;
}

export interface MonthlyTotalXrayFee {
    monthOfYear: number;
    sum: number;
}
