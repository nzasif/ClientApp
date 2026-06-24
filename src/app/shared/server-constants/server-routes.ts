export const apiBaseUrl = 'https://localhost:44355/';
// export const apiBaseUrl = window.location.origin + '/'; // when publish to iis

export const apiRoutes = {
  // Routes for Account/Manage
  ProfileUpdateRoute: 'api/AccountManage/updateprofile',
  ProfileViewRoute: 'api/AccountManage/viewprofile',
  ChangeUserNameRoute: 'api/AccountManage/changeusername',
  SetProfilePicRoute: 'api/AccountManage/setprofilepic',
  ChangeEmailRoute: 'api/AccountManage/changeemail',
  ChangePasswordRoute: 'api/AccountManage/changepassword',
  RemoveAccountRoute: 'api/AccountManage/removeaccount',

  /// Doctor section routes
  // drAccountant
  CalculatePaymentRoute: 'api/dr/accountant/calculatepayment',
  ConfirmPaymentRoute: 'api/dr/accountant/confirmpayment',

  // DrAssistant Routes
  DrSearchAppointmentsRoute: 'api/dr/assistant/searchappointments',
  GetTodayAppointmentsRoute: 'api/dr/assistant/gettodayappointments',
  GetAppointmentsCountRoute: 'api/dr/assistant/GetAppointmentsCount',
  GetAppointmentDetailRoute: 'api/dr/assistant/getAppointmentDetail',
  RejectAppointmentRoute: 'api/dr/assistant/RejectAppointment',
  UnRejectAppointmentRoute: 'api/dr/assistant/unrejectappointment',
  // clinic info management
  AddDrPracTimeRoute: 'api/dr/assistant/AddDrPracTime',
  GetDrPracTimesRoute: 'api/dr/assistant/GetDrPracTimesRoute',
  UpdateDrPracTimeRoute: 'api/dr/assistant/UpdateDrPracTime',
  DeleteDrPracTimeRoute: 'api/dr/assistant/DeleteDrPracTime',
  AddDrHolidayRoute: 'api/dr/assistant/AddDrHoliday',
  UpdateDrHolidayRoute: 'api/dr/assistant/UpdateDrHoliday',
  GetDrHolidaysRoute: 'api/dr/assistant/GetDrHolidays',
  DeleteDrHolidayRoute: 'api/dr/assistant/DeleteDrHoliday',

  // DrLabStaff
  GetReferredLabTestsRoute: 'api/dr/labstaff/getreferredlabtests',
  GetReferredLabTestRoute: 'api/dr/labstaff/getreferredlabtest',
  SubmitLabTestResultsRoute: 'api/dr/labstaff/submitlabtestresults',
  ViewLabTestsRoute: 'api/dr/labstaff/ViewLabTestsRoute',
  ViewLabTestRoute: 'api/dr/labstaff/ViewLabTestRoute',

 // DrPharmacyController routes
  GetAllDrugsRoute: 'api/dr/pharmacy/getalldrugs',
  SearchDrugRoute: 'api/dr/pharmacy/searchdrug',
  AddDrugRoute: 'api/dr/pharmacy/adddrug',
  UpdateDrugRoute: 'api/dr/pharmacy/updatedrug',
  DeleteDrugRoute: 'api/dr/pharmacy/deletedrug',
  ViewPatDrugsRoute: 'api/dr/pharmacy/viewpatdrugs',
  ViewPrescriptionRoute: 'api/dr/pharmacy/ViewPrescription',
  ViewAllPrescriptionsRoute: 'api/dr/pharmacy/ViewAllPrescriptions',

  // DrXrayStaffController routes
  SubmitXrayResultRoute: 'api/dr/xraystaff/submitxrayresult',
  GetReferredXraysRoute: 'api/dr/xraystaff/getreferredxrays',
  GetReferredXrayRoute: 'api/dr/xraystaff/getreferredxray',
  ViewPatXraysRoute: 'api/dr/xraystaff/ViewPatXraysRoute',
  ViewPatXrayRoute: 'api/dr/xraystaff/ViewPatXrayRoute',

  // DrCheckPatController routes
  InitPatReportRoute: 'api/dr/checkpat/initpatreport',
  GeneratePatReportRoute: 'api/dr/checkpat/generatepatreport',
  ReOpenReportRoute: 'api/dr/checkpat/reopenreport',
  ReferLabTestsRoute: 'api/dr/checkpat/referlabtests',
  UpdateReferLabTestRoute: 'api/dr/checkpat/updatereferlabtests',
  RemoveLabTestRoute: 'api/dr/checkpat/removelabtest',
  ReferXrayRoute: 'api/dr/checkpat/referxray',
  UpdateReferXrayRoute: 'api/dr/checkpat/updatereferxray',
  RemoveXrayRoute: 'api/dr/checkpat/removexray',
  AddPatDrugRoute: 'api/dr/checkpat/addpatdrug',
  UpdatePatDrugRoute: 'api/dr/checkpat/updatepatdrug',
  RemovePatDrugRoute: 'api/dr/checkpat/removepatdrug',
  CancelReportRoute: 'api/dr/checkpat/cancelreport',
  ChangeAppointStatusRoute: 'api/dr/checkpat/ChangeAppointStatus',
  GetPatMedHistoryRoute: 'api/dr/checkpat/getpatmedhistory',
  ViewPatReportRoute: 'api/dr/checkpat/viewpatreport',

  // DrReviewController routes
  DrViewReviewsRoute: 'api/dr/reviews/drviewreviews',
  ToggleReportReviewRoute: 'api/dr/reviews/togglereportreview',

  // DrDetailsController routes
  AddOrUpdateDrDetailRoute: 'api/dr/details/AddOrUpdateDrDetail',
  ViewDrDetailRoute: 'api/dr/details/ViewDrDetail',
  ToggleDrVisibilityRoute: 'api/dr/details/ToggleDrVisibility',
  // dr staff manage routes
  AddDrStaffRoute: 'api/dr/managestaff/AddDrStaff',
  ViewAllStaffDetailsRoute: 'api/dr/managestaff/ViewAllStaffDetails',
  UpdateStaffDataRoute: 'api/dr/managestaff/UpdateStaffData',
  RemoveStaffRoute: 'api/dr/managestaff/RemoveStaff',
  SetStaffProfilePicRoute: 'api/dr/managestaff/setStaffProfilePicRoute',


  // DrFeedbackController routes
  GetMessagesRoute: 'api/dr/feedbackcontroller/GetMessages',
  GetMessageRoute: 'api/dr/feedbackcontroller/GetMessage',
  ToggleReadMessageRoute: 'api/dr/feedbackcontroller/ToggleReadMessage',
  RemoveMsgFromYourChatRoute: 'api/dr/feedbackcontroller/RemoveMsgFromYourChat',
  DoReplyRoute: 'api/dr/feedbackcontroller/DoReply',
  RemoveReplyRoute: 'api/dr/feedbackcontroller/RemoveReply',

  // dr progress routes
  DrProgressControllerRoute: 'api/dr/drprogress',
  // method routes
  ViewMonthlyProgressRoute: 'api/dr/drprogress/ViewMonthlyProgress',
  ViewYearlyProgressRoute: 'api/dr/drprogress/ViewYearlyProgress',
  ViewVisitsRoute: 'api/dr/drprogress/viewvisits',

  // DrAccountantController
  //
  ViewAllPaymentsRoute: 'api/dr/accountant/viewallpayments',
  GetPaymentRoute: 'api/dr/accountant/getpayment',
  ToggleConfirmPaymentRoute: 'api/dr/accountant/toggleconfirmpayment',
  DrViewPaymentRoute: 'api/dr/accountant/DrViewPayment',

  /// <summary>
  /// Patient section
  /// </summary>
  // PatAppointmentController routes
  CreateAppointmentRoute: 'api/pat/appointment/create',
  PatViewAllAppointmentsRoute: 'api/pat/appointment/ViewAllAppointments',
  ViewAppointmentDetailAsyncRoute: 'api/pat/appointment/ViewAppointmentDetail',
  CancelAppointmentRoute: 'api/pat/appointment/CancelAppointment',
  TrackAppointmentRoute: 'api/pat/appointment/TrackAppointment',

  // PatCommentController routes
  AddOrUpdatePatReviewRoute: 'api/pat/review/AddOrUpdatePatReview',
  RemovePatReviewRoute: 'api/pat/review/PatRemoveReview',
  PatGetAllReviewsRoute: 'api/pat/review/patgetallreviews',

  // PatFeedbackController routes
  PatGetConversationRoute: 'api/pat/feedback/PatGetConversation',
  SendMessageRoute: 'api/pat/feedback/SendMessage',
  RemoveMessageRoute: 'api/pat/feedback/RemoveMessage',
  ToggleReadReplyRoute: 'api/pat/feedback/ToggleReadReply',

  // PatReportController routes
  PatViewReportRoute: 'api/pat/report/patviewreport',
  PatGetAllReportsRoute: 'api/pat/report/patgetallreports',
  PatDeleteReportRoute: 'api/pat/report/delete',
  PatRecoverReportRoute: 'api/pat/report/recover',
  PatToggleReportVisibilityRoute: 'api/pat/report/patToggleReportVisiblility',
  GetAllVisitedDrsRoute: 'api/pat/report/getallvisiteddrs',
  PatViewPaymentRoute: 'api/pat/report/patViewPayment',

  // SearchDrController routes
  SearchDrByNameRoute: 'api/searchdr/byname',
  SearchDrBySpecialtyRoute: 'api/searchdr/byspecialty',
  GetDrDetailsRoute: 'api/searchdr/details',
  GetTopTenDrsRoute: 'api/searchdr/toptendrs',
};

export const authApiRoutes = {
  // Routes for Account/Register
  SigninRoute: 'api/Account/Register/signin',
  SigupRoute: 'api/Account/Register/signup',
  ConfirmEmailRoute: 'api/Account/Register/confirmemail',
  SignoutRoute: 'api/Account/Register/signout',
  ResendConfirmEmailRoute: 'api/Account/Register/resendconfirmemail',
  ResetPasswordRoute: 'api/Account/Register/resetpassword',
  ForgotPasswordRoute: 'api/Account/Register/forgotpassword'
};
