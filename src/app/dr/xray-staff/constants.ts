export const xrayStaffComponentPaths = {
  xrayStaffDashboard: 'xrayStaffDashboard',
  manageXrays: 'manageXrays',
};

export const xrayStaffRoutes = {
  manageXrays: '/' + xrayStaffComponentPaths.xrayStaffDashboard + '/' + xrayStaffComponentPaths.manageXrays,
};

// dr will call these methods from hub
// staff will listen to theses
export const onMethodNames = {
  updateReferredXray: 'updateReferredXray'
};

// staff will call these from hub on staff side
// dr will listen for these
export const drMethodNames = {
  updateDrXray: 'updateDrXray',
};

