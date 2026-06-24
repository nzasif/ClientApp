import { roles } from 'src/app/auth/auth-constants';

export interface StaffCreateModel {
    fullName: string;
    userName: string;
    email: string;
    phoneNumber: string;
    DOB: string;
    gender: string;
    province: string;
    city: string;
    street: string;
    password: string;
    roles: string[];
    // profilePic: FormData;
    staffSalary: number;
}

export interface StaffUpdateModel {
    staffId: string;
    staffUserId: string;
    fullName: string;
    userName: string;
    email: string;
    phoneNumber: string;
    DOB: string;
    gender: string;
    province: string;
    city: string;
    street: string;
    password: string;
    roles: string[];
    staffSalary: number;
    // profilePic: FormData;
}

export interface StaffViewModel {
    staffUserId: string;
    staffId: string;
    fullName: string;
    userName: string;
    email: string;
    phoneNumber: string;
    DOB: string;
    gender: string;
    province: string;
    city: string;
    street: string;
    password: string;
    roles: string[];
    staffSalary: number;
    profilePicUri: string;
    isRemoved: boolean;
    regDate: string;
    updateDate: string;
}

interface Role {
    name: string;
    selected: boolean;
}

export const StaffRoles: Role[] = [
    { name: roles.DrAccountantRole, selected: false },
    { name: roles.DrAssistantRole, selected: false },
    { name: roles.DrLabStaffRole, selected: false },
    { name: roles.DrPharmacyStaffRole, selected: false },
    { name: roles.DrXrayStaffRole, selected: false }
];
