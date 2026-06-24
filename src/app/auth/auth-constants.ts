export const roles = {
    StaffRole: 'STAFF',

    DrLabStaffRole: 'DRLABSTAFF',
    DrXrayStaffRole: 'DRXRAYSTAFF',
    DrAssistantRole: 'DRASSISTANT',
    DrPharmacyStaffRole: 'DRPHARMACYSTAFF',
    DrAccountantRole: 'DRACCOUNTANT',

    DrRole: 'DR',
    NormalUserRole: 'NORMALUSER'
};

export const authComponentPaths = {
    login: 'account/login',
    signup: 'account/signup',
    regConfirmed: 'account/regconfirmed',
};

export const authRoutes = {
    loginRoute: '/' + authComponentPaths.login,
    signupRoute: '/' + authComponentPaths.signup,
    regConfirmedRoute: '/' + authComponentPaths.regConfirmed,
};
