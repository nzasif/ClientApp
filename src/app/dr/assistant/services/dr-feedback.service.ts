import { Injectable } from '@angular/core';
import { IServerResponse } from 'src/app/shared/Interfaces/server-respose-interfaces';
import { ServerApiService } from 'src/app/shared/services/server/server-api.service';
import { apiRoutes } from 'src/app/shared/server-constants/server-routes';
import { Observable, Subject } from 'rxjs';
import { DrMessageReplyCreateModel, DrMessageViewModel, DrMessageReplyViewModel, DrMessagesModel } from '../models/dr-feedback-models';
import { tap } from 'rxjs/operators';
import { NgForage } from 'ngforage';
import { NgForageStores } from 'src/app/shared/local-constants/ngf-constants';
import { FeedbackSignalRService } from './signal-r/feedback-signal-r.service';

@Injectable({
  providedIn: 'root'
})
export class DrFeedbackService {

  private drMessageStore: NgForage;
  constructor(
    private api: ServerApiService,
    private ngf: NgForage,
    private feedbackSignalR: FeedbackSignalRService,
  ) {
    this.drMessageStore = ngf.clone({storeName: NgForageStores.drMessageStore});
  }

  public replyesUpdateSubject = new Subject<string>();

  getTop30Messages(offset: number): Observable<IServerResponse> {
    return new Observable<IServerResponse>(sub => {
      let msgs: DrMessageViewModel[] = [];
      this.drMessageStore.iterate<DrMessageViewModel, void>((m, k, i) => {
        msgs.push(m);
      }).then(() => {
        if (msgs.length > 0 && !navigator.onLine) {
          const totalCount = msgs.length;
          // msgs = msgs.reverse(); already in saved in descending order as server gives in that order
          msgs = msgs.sort(this.sortMessagesDesc);
          msgs = (msgs.length > offset + 30) ? msgs.slice(offset, offset + 30) : msgs;

          const messages: DrMessagesModel = {
            totalCount,
            drMessages: msgs
          };

          sub.next({status: '200', error: null, result: {messages}});
          sub.complete();
          return;
        }

        this.api.doGet(apiRoutes.GetMessagesRoute + '?offset=' + offset, true).subscribe(res => {
          if (res.error !== null) {
            sub.next(res);
            sub.complete();
            return;
          }

          msgs = res.result.messages.drMessages as DrMessageViewModel[];

          msgs.forEach(m => {
            this.drMessageStore.setItem(m.messageId, m).then(() => console.log('msg added'));
          }); // foreach

          sub.next(res);
          sub.complete();
        }); // api
      }); // then
    }); // new Obserble
  }

  doReply(reply: DrMessageReplyCreateModel): Observable<IServerResponse> {
    return this.api.doPost(apiRoutes.DoReplyRoute, reply, true).pipe(
      tap(res => {
        if (res.error !== null) {
          return;
        }

        const replyView: DrMessageReplyViewModel = {
          replyId: res.result.replyId,
          replyDate: res.result.replyDate,
          replyText: reply.replyText,
          messageId: reply.messageId,
          isRead: false,
        };

        this.drMessageStore.getItem<DrMessageViewModel>(reply.messageId).then(m => {
          m.drMessageReplies.push(replyView);

          this.drMessageStore.setItem(m.messageId, m).then(() => {
            // message update as new reply added
            // this.messageUpdateSubject.next(reply.messageId);
          });
        });
      })
    );
  }

  removeMessageFromChat(messageId: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.RemoveMsgFromYourChatRoute + '?messageId=' + messageId, true).pipe(
      tap(res => {
        if (res.error !== null) {
          // may be removed by user
          if (res.status === '404') {
            this.drMessageStore.removeItem(messageId).then(() => {});
          }
          return;
        }
        this.drMessageStore.removeItem(messageId).then(() => {
          //
          // donot do this through subject, cause on get msg will not found
          // just simply remove at UI, when remove message btn is clicked in component
          // this.messageUpdateSubject.next(messageId);
        });
      })
    );
  }

  removeReply(replyId: string, messageId?: string): Observable<IServerResponse> {
    return this.api.doGet(apiRoutes.RemoveReplyRoute + '?replyId=' + replyId, true).pipe(
      tap(res => {
        if (res.error !== null) {
          if (res.error.type === '404') {
            this.drMessageStore.getItem<DrMessageViewModel>(messageId).then(m => {
              m.drMessageReplies = m.drMessageReplies.filter(r => r.replyId === replyId);

              this.drMessageStore.setItem(m.messageId, m).then(() => {
                console.log('reply removed');
                // simply remove the reply
                // this.messageUpdateSubject.next(messageId);
              });
            });
          }
          return;
        }

        this.drMessageStore.getItem<DrMessageViewModel>(messageId).then(m => {
          m.drMessageReplies = m.drMessageReplies.filter(r => r.replyId === replyId);

          this.drMessageStore.setItem(m.messageId, m).then(() => {
            console.log('reply removed');
            // simply remove the reply
            // this.messageUpdateSubject.next(messageId);
          });
        });
      })
    );
  }

  getMessage(messageId: string) {
    return new Observable<IServerResponse>(sub => {

      this.drMessageStore.getItem<DrMessageViewModel>(messageId)
      .then((message) => {
        if (message !== null) {
          sub.next({status: '200', error: null, result: {message}});
          sub.complete();
          return;
        }

        this.api.doGet(apiRoutes.GetMessageRoute + '?messageId=' + messageId, true).subscribe(res => {
          if (res.error !== null) {
            return;
          }

          message = res.result.message as DrMessageViewModel;

          this.drMessageStore.setItem(message.messageId, message).then(() => {
            console.log('msg added');
            sub.next(res);
            sub.complete();
          });
        }); // api
      }); // then
    }); // new Obserble
  }

  // give newly added reply
  getMessageReply(messageId: string, replyId: string): Promise<DrMessageReplyViewModel> {
    return this.drMessageStore.getItem<DrMessageViewModel>(messageId)
    .then((message) => {
      if (message !== null) {
        return Promise.resolve(message.drMessageReplies.find(r => r.replyId === replyId));
      }
      return Promise.resolve(null);
    });
  }

  clearChat() {
    this.drMessageStore.clear().then(() => {
      console.log('cleared');
    });
  }

  private sortMessagesDesc(a: DrMessageViewModel, b: DrMessageViewModel) {
    if (a.messageDateTime > b.messageDateTime) {
      // return 1; ascending
      return -1;
    }

    if (a.messageDateTime < b.messageDateTime) {
      // return -1; for ascending
      return 1;
    }

    return 0;
  }
}
