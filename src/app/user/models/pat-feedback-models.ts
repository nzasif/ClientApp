export interface PatConversationViewModel {
    drId: string;
    drName: string;
    drSpecialty: string;
    drProfilePicUri: string;
    patMessages: PatMessageViewModel[];
}

export interface PatMessageViewModel {
    messageId: string;
    messageText: string;
    isRead: boolean;
    messageDate: string;

    messageReplies: MessageReplyViewModel[];
}

export interface MessageReplyViewModel {
    replyId: string;
    replyText: string;
    replyDate: string;
}

// create model
export interface PatMessageModel {
    drId: string;
    messageText: string;
}

// dr signalr reply
export interface DrSignalrReplyViewModel {
    drId: string;
    messageId: string;

    reply: MessageReplyViewModel;
}
