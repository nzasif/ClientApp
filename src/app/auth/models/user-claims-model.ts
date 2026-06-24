export interface UserClaimsModel {
    userId: string;
    roles: string[];

    drId?: string;
    staffId?: string;
    staffDrId?: string;
    staffDrUserId?: string;
}
