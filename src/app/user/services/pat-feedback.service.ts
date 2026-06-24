import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { PatMessageModel, PatConversationViewModel, PatMessageViewModel, DrSignalrReplyViewModel } from '../models/pat-feedback-models';
import { tap } from 'rxjs/operators';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';

@Injectable({
  providedIn: 'root'
})
export class PatFeedbackService {

  private conversationStore: NgForage;

  constructor(
    private api: ServerApiService,
    private ngf: NgForage,
  ) {
    this.conversationStore = ngf.clone({storeName: NgForageStores.conversationStore});
  }

  public updateConversationSubject = new Subject();

  getAllVisitedDrs(): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.GetAllVisitedDrsRoute, true);
  }

  getConversation(drId): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      this.conversationStore.getItem<PatConversationViewModel>(drId).then(conversation => {
        if (conversation !== null) {
          sub.next({status: '200', error: null, result: {conversation}});
          sub.complete();
          return;
        }

        this.api.doGet(apiRoutes.PatGetConversationRoute + '?drId=' + drId, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          conversation = res.result.conversation as PatConversationViewModel;
          this.conversationStore.setItem(conversation.drId, conversation).then(() => {
            sub.next(res);
            sub.complete();
          });
        });
      });
    });
  }

  sendMessage(message: PatMessageModel): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.SendMessageRoute, message, true).pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        const m: PatMessageViewModel = {
          messageId: res.result.messageId,
          messageDate: res.result.messageDate,
          isRead: false,
          messageReplies: [],
          messageText: message.messageText
        };

        this.conversationStore.getItem<PatConversationViewModel>(message.drId).then(c => {
          if (c !== null) {
            c.patMessages.push(m);

            this.conversationStore.setItem(c.drId, c).then(() => {
              console.log('msg sent');
              this.updateConversationSubject.next();
            });
          }
        });
      })
    );
  }

  deleteMessage(msgId: string, drId?: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.RemoveMessageRoute + '?messageId=' + msgId, true).pipe(
      tap(res => {
        if (res.error !== null) {
          if (res.error.type === '404') {
            this.conversationStore.getItem<PatConversationViewModel>(drId).then(c => {
              if (c !== null) {
                c.patMessages = c.patMessages.filter(m => m.messageId !== msgId);

                this.conversationStore.setItem(drId, c).then(() => {
                  this.updateConversationSubject.next();
                });
              }
            });
          }
          return;
        }

        this.conversationStore.getItem<PatConversationViewModel>(drId).then(c => {
          if (c !== null) {
            c.patMessages = c.patMessages.filter(m => m.messageId !== msgId);

            this.conversationStore.setItem(drId, c).then(() => {
              this.updateConversationSubject.next();
            });
          }
        });
      })
    );
  }

  // will be called by pat signalr
  addDrReply(replyView: DrSignalrReplyViewModel) {
    console.log('add reply called');
    this.conversationStore.getItem<PatConversationViewModel>(replyView.drId).then(c => {
      console.log(c);
      if (c !== null) {
        c.patMessages.forEach(m => {
          if (m.messageId === replyView.messageId) {
            m.messageReplies.push(replyView.reply);
            console.log(replyView.reply);
            return;
          }
        });

        this.conversationStore.setItem(c.drId, c).then(() => {
          this.updateConversationSubject.next();
        });
      }
    });
  }
}
