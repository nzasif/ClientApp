export const userComponentPaths = {
    // pat/user paths
    uDashboard: 'udashboard',
    manageProfile: 'manageprofile',
    makeAppoint: 'makeappointment',
    manageAppointments: 'manageappointments',
    trackAppointment: 'trackappointment',
    reportList: 'reportList',
    viewReportDetail: 'viewReportDetail',
    patReviews: 'patReviews',
    patAllVisits: 'patAllVisits',
    patFeedback: 'patFeedback',
    patViewPayment: 'patViewPayment',
};

export const userRoutes = {
    // pat/user routes
    uDashboardRoute: '/' + userComponentPaths.uDashboard,
    makeAppointRoute: '/' + userComponentPaths.uDashboard + '/' + userComponentPaths.makeAppoint,
    manageProfileRoute: '/' + userComponentPaths.uDashboard + '/' + userComponentPaths.manageProfile,

    manageAppointmentRoute: '/'
    + userComponentPaths.uDashboard
    + '/' + userComponentPaths.manageAppointments,

    trackAppointmentRoute: '/'
    + userComponentPaths.uDashboard
    + '/' + userComponentPaths.trackAppointment,

    reportListRoute: '/'
    + userComponentPaths.uDashboard
    + '/' + userComponentPaths.reportList,

    viewReportDetailRoute: '/'
    + userComponentPaths.uDashboard
    + '/' + userComponentPaths.viewReportDetail,

    patReviewsRoute: '/'
    + userComponentPaths.uDashboard
    + '/' + userComponentPaths.patReviews,

    patAllVisits: '/'
    + userComponentPaths.uDashboard
    + '/' + userComponentPaths.patAllVisits,

    patFeedbackRoute: '/'
    + userComponentPaths.uDashboard
    + '/' + userComponentPaths.patFeedback,

    patViewPaymentRoute: '/'
    + userComponentPaths.uDashboard
    + '/' + userComponentPaths.patViewPayment,
};

export const onMethodNames = {
    receiveReply: 'receiveReply',
    appointmentAlert: 'appointmentAlert',
  };

export const drMethods = {
    receiveReply: 'receiveMessage',
};
