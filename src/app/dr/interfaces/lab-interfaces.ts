export interface ILabStatusChange {
    patReportId: string;
    status: any;

    labTestId?: string;
    isRemoved?: boolean;
    isRemovedAll?: boolean;
    isFromSignalR?: boolean;
}
