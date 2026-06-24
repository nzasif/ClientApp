export interface DrSearchResult {
    drPicUri: string;
    drName: string;
    drSpecialty: string;
    drAddress: string;
    drPracTime: string;
    drPhone: string;
    drDisc: string;
    // if (starCount==3) then show 3 star image
    starCount: number;
    // required for review template show/hide
    isReviewsShown: boolean;
}
