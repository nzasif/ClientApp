export const drComponentPaths = {
      //#region  dr routes
  drDashboard: 'drdashboard',

  // child routes
  drCheckPat: 'checkpatient',
  confirmEmail: 'confirmemail',
  emailConfirmed: 'emailConfirmed',
  drDefault: '',
  viewReport: 'viewreport' ,
  drManageAccount: 'manageacc',
  drViewVisits: 'viewVisits',

  staffList: 'managestaff',
  staffUpdate: 'updatestaff',
  staffCreate: 'createstaff',
  staffDetail: 'staffDetail',

  viewAccount: 'viewaccount',
  updateAccount: 'updateaccount',

  drMonthlyProgress: '',
  drYearlyProgress: 'drYearlyProgress',
  drReviews: 'drReviews',
  drViewPayment: 'drViewPayment',
};
//#endregion

//#region dr nav urls
export const drRoutes = {
  drDashboard: '/' + drComponentPaths.drDashboard,
  drCheckPat: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.drCheckPat,
  confirmEmail: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.confirmEmail,
  emailConfirmed: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.emailConfirmed,
  drDefault: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.drDefault,
  viewReport: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.viewReport,
  drManageAccount: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.drManageAccount,

  staffList: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.staffList,
  staffCreate: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.staffCreate,
  staffDetail: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.staffDetail,
  staffUpdate: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.staffUpdate,

  viewAccount: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.viewAccount,
  updateAccount: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.updateAccount,
  viewVisitsRoute: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.drViewVisits,

  drMonthlyProgresssRoute: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.drMonthlyProgress,
  drYearlyProgresssRoute: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.drYearlyProgress,

  drReviewsRoute: '/' +  drComponentPaths.drDashboard + '/' + drComponentPaths.drReviews,

  drViewPayment: '/' + drComponentPaths.drDashboard + '/' + drComponentPaths.drViewPayment,
};

// dr-staff will call these methods from hub
// dr will listen to these
export const onMethodNames = {
  updateDrLab: 'updateDrLab',
  updateDrXray: 'updateDrXray',
  receiveMessage: 'receiveMessage',
};

// dr will call these from hub on staff side
// staff will listen to these
export const staffMethodNames = {
  updateReferredLabTest: 'updateReferredLabTest',
  updateReferredXray: 'updateReferredXray',
  updatePayments: 'updatePayments',
  updatePrescriptions: 'updatePrescriptions',
  updateAppointmentStatus: 'updateAppointmentStatus',
};

export const patMethods = {
  receiveReply: 'receiveReply',
  appointmentAlert: 'appointmentAlert',
};
