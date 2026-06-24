export const accountantComponentsPaths = {
    dashboard: 'accountDashboard',
    viewPayments: 'viewPayments',
    confirmPayment: 'confirmPayment'
};

export const accountantRoutes = {
    dashboardRoute: '/' + accountantComponentsPaths.dashboard,
    viewPaymentsRoute: '/' + accountantComponentsPaths.dashboard + '/' +  accountantComponentsPaths.viewPayments,
    confirmPaymentRoute: '/' + accountantComponentsPaths.dashboard + '/' + accountantComponentsPaths.confirmPayment,
};

// dr will call these methods from hub
// staff will listen to theses
export const onMethodNames = {
    updatePayments: 'updatePayments'
};

// staff will call these from hub on staff side
// dr will listen for these
export const drMethodNames = {
  updateDr: 'updateDr',
};
