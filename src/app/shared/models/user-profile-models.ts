export interface UserProfileUpdateModel {
    fullName: string;
    phoneNumber: string;
    dob: string;
    gender: string;
    street: string;
    city: string;
    province: string;
}

export interface UserProfileViewModel {
    fullName: string;
    userName: string;
    email: string;
    phoneNumber: string;
    dob: string;
    gender: string;
    street: string;
    city: string;
    province: string;
    profilePicUri: string;
    regDate: string;
    updateDate: string;
}

export interface ChangeUserNameModel {
    newUserName: string;
    password: string;
}

export interface ChangeEmailModel {
    newEmail: string;
    password: string;
}

export interface ChangePasswordModel {
    newPassword: string;
    oldPassword: string;
}
