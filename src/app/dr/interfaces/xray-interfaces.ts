export interface IXrayStatusChange {
    patReportId: string;
    status: any;

    xrayId?: string;
    isRemoved?: boolean;
    isRemovedAll?: boolean;
    isFromSignalR?: boolean;
}
