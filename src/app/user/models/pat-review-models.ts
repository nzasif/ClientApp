export interface PatReviewViewModel {
    drId: string;
    drName: string;
    drProfilePicUrl: string;
    patReview: PatReviewModel;
}

export interface PatReviewModel {
    reviewId: string;
    drId: string;
    reviewText: string;
    rating: number;
    reviewDate: string;
}

export interface VisitedDrsViewModel {
    drId: string;
    drName: string;
    drProfilePicUri: string;
    drSpecialty: string;
    drAddress: string;
    visitDate: string;
    reportId: string;
    paymentId: string;
}
