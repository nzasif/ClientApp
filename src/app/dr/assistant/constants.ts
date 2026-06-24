export const assistantComponentPaths = {
  // assistant routes
  assistantDashboard: 'assistDashboard',
  manageDrPracTimes: 'managepractimes',
  manageDrHolidays: 'manageHolids',
  manageAppointments: 'manageAppointments',
  drFeedback: 'feedback',
  viewAppointDetail: 'viewAppointDetail'
};

export const assistantRoutes = {
  // staff urls
  assistDashboard: '/' + assistantComponentPaths.assistantDashboard,
  assistManageDrPracTimes: '/' + assistantComponentPaths.assistantDashboard + '/' + assistantComponentPaths.manageDrPracTimes,
  managePracTimes: '/' + assistantComponentPaths.assistantDashboard + '/' + assistantComponentPaths.manageDrPracTimes,
  manageHolidays: '/' + assistantComponentPaths.assistantDashboard + '/' + assistantComponentPaths.manageDrHolidays,
  manageAppointments: '/' + assistantComponentPaths.assistantDashboard + '/' + assistantComponentPaths.manageAppointments,
  viewAppointDetail: '/' + assistantComponentPaths.assistantDashboard + '/' + assistantComponentPaths.viewAppointDetail,
  drFeedbackRoute: '/' +  assistantComponentPaths.assistantDashboard + '/' + assistantComponentPaths.drFeedback,
};

// dr-staff will call these methods from hub
// dr will listen to these
export const onMethodNames = {
  updateAppointmentStatus: 'updateAppointmentStatus',
};

// dr will call these from hub on staff side
// staff will listen to these
export const drMethodNames = {
};
