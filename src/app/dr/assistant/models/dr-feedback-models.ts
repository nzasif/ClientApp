export interface DrMessagesModel {
    totalCount: number;
    drMessages: DrMessageViewModel[];
}

export interface DrMessageViewModel {
    messageId: string;
    messageText: string;
    messageDateTime: string;
    drMessageReplies: DrMessageReplyViewModel[];
    patName: string;
    patId: string;
    patAddress: string;
    patProfilePicUri: string;
}

export interface DrMessageReplyViewModel {
    replyId: string;
    replyText: string;
    isRead: boolean;
    replyDate: string;

    // for client side
    messageId?: string;
}

export interface DrMessageReplyCreateModel {
    messageId: string;
    replyText: string;
}

// for signalR
export interface DrSignalRMessageViewModel {
    messageId: string;
    messageText: string;
    messageDate: string;
    patName: string;
    patId: string;
    patAddress: string;
    patProfilePicUri: string;
}
