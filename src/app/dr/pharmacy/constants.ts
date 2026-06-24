export const pharmacyComponentPaths = {
    dashboardComponent: 'pharmacy',
    //
    listDrugsComponent: 'listDrugs',
    addDrugComponent: 'addDrugs',
    updateDrugComponent: 'updateDrugs',
    viewPrescriptions: 'viewPrescriptions'
};

export const pharmacyRoutes = {
    dashboard: '/' + pharmacyComponentPaths.dashboardComponent,
    listDrugs: '/' + pharmacyComponentPaths.dashboardComponent + '/' + pharmacyComponentPaths.listDrugsComponent,
    addDrug: '/' + pharmacyComponentPaths.dashboardComponent + '/' + pharmacyComponentPaths.addDrugComponent,
    updateDrug: '/' + pharmacyComponentPaths.dashboardComponent + '/' + pharmacyComponentPaths.updateDrugComponent,
    viewPrescriptions: '/' + pharmacyComponentPaths.dashboardComponent + '/' + pharmacyComponentPaths.viewPrescriptions,
};

// dr will call these methods from hub
// staff will listen to theses
export const onMethodNames = {
    updatePrescriptions: 'updatePrescriptions'
};

// staff will call these from hub on staff side
// dr will listen for these
export const drMethodNames = {
    updateDr: 'updateDr',
};
