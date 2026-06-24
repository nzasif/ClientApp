export interface DrsSearchResultsModel {
    totalResultsFound: number;
    searchedDrs: PatDrProfileViewModel[];
}

export interface PatDrProfileViewModel {
    drId: string;
    drName: string;
    drAddress: string;
    drGender: string;
    drPhoneNumber: string;
    drSpecialty: string;
    drProfilePicUri: string;
}

export interface PatDrDetailViewModel {
    drId: string;
    drName: string;
    drProfilePicUri: string;
    drAge: string;
    drGender: string;
    drEmail: string;
    drPhoneNumber: string;
    drSpecialty: string;
    drQualification: string;
    drExperience: string;
    drFee: string;
    drAddress: string;
    drDescription: string;

    drHolidays: string[];
    drReviews: PatDrReviewViewModel[];
    drPracTimes: PatDrPracTimeViewModel[];
}

export interface PatDrReviewViewModel {
    patName: string;
    patAddress: string;
    reviewText: string;
    reviewDate: string;
    rating: number;
}

export interface PatDrPracTimeViewModel {
    drPracTimeId: string;
    drPracTimeName: string;
    drPracStartTime: string;
    drPracEndTime: string;
}

export interface TopDrs {
    drId: string;
    drName: string;
    drAddress: string;
    drPhoneNumber: string;
    drSpecailty: string;
    profilePicUri: string;
    satisfactionRate: number;
}
