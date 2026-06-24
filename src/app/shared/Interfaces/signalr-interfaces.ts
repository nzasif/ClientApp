//// Senders will use this to send notifications
export interface IHubNotification {
    // this will used to find the receivers
    receiversIds: string[];
    // method name to call on receiver side from hub
    clientMethodName: string;
    // this data will be sent to the receviers
    // recever will extract their specific data like =>
    // data.labTestId, data.patName | data.reportId etc.
    data: any;
}
