export interface IServerResponse {
    status?: string;
    error?: IErrorModel;
    result?: any;
}

interface IErrorModel {
    type: string;
    message: string;
}

export interface IHubResponse {
    status?: string;
    result?: string;
}