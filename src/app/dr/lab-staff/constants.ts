export const labStaffComponentPaths = {
    //#region dr staff routes
  labStaffDashboard: 'labStaffDashboard',
  manageLabTests: 'managelabtests',
};

export const labStaffRoutes = {
  manageLabTests: '/' + labStaffComponentPaths.labStaffDashboard + '/' + labStaffComponentPaths.manageLabTests,
};

// dr will call these methods from hub
// staff will listen to theses
export const onMethodNames = {
  updateReferredLabTest: 'updateReferredLabTest'
};

// staff will call these from hub on staff side
// dr will listen for these
export const drMethodNames = {
  updateDrLab: 'updateDrLab',
};
