import { Component, OnInit, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DrReplyComponent } from '../dr-reply/dr-reply.component';
import { YesNoDialogComponent } from 'src/app/shared/dialogs/yes-no-dialog/yes-no-dialog.component';
import { DrMessageViewModel, DrMessagesModel } from '../../../models/dr-feedback-models';
import { DrFeedbackService } from '../../../services/dr-feedback.service';
import { FeedbackSignalRService } from '../../../services/signal-r/feedback-signal-r.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-messages',
  templateUrl: './dr-messages.component.html',
  styleUrls: ['./dr-messages.component.scss']
})
export class DrMessagesComponent implements OnInit {

  messages: DrMessageViewModel[] = [];
  totalCount = 0;

  offset = 0;

  constructor(
    private dialog: MatDialog,
    private drFeedback: DrFeedbackService,
    private drFeedbackSignalR: FeedbackSignalRService,
    private appResponse: AppService
    ) { }

  ngOnInit(): void {
    this.getTop30Messages();

    // when pat add message.
    this.drFeedbackSignalR.receiveMessageSubject.subscribe(msgId => {
      this.getMessage(msgId);
    });
  }

  // also add the reply at client at top
  openReplyBox(msgId, msgText) {
    this.dialog.open(DrReplyComponent, {
      data: {msgId, msgText}
    }).afterClosed().subscribe(replyId => {
      if (replyId !== null) {
        this.drFeedback.getMessageReply(msgId, replyId).then(r => {
          this.messages.forEach(m => {
            if (m.messageId === msgId) {
              m.drMessageReplies.unshift(r);
              return;
            }
          });
        });
      }
    });
  }

  deleteReply(replyId: string, msgId: string) {
    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(yes => {
      if (yes) {
        this.drFeedback.removeReply(replyId, msgId).subscribe(res => {
          if (res.error !== null) {
            if (res.error.type === '404') {
              this.messages.forEach(m => {
                if (m.messageId === msgId) {
                  m.drMessageReplies = m.drMessageReplies.filter(r => r.replyId !== replyId);
                  return;
                }
              });
            }
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }
          this.messages.forEach(m => {
            if (m.messageId === msgId) {
              m.drMessageReplies = m.drMessageReplies.filter(r => r.replyId !== replyId);
              return;
            }
          });
        });
      }
    });
  }

  removeMessageFromChat(msgId) {
    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.drFeedback.removeMessageFromChat(msgId).subscribe(res => {
          if (res.error !== null) {
            if (res.status === '404') {
              this.messages = this.messages.filter(m => m.messageId !== msgId);
              return;
            }
            this.appResponse.showResponse(res.error.message, 'error', 5);
            return;
          }
        });
      }
    });
  }

  private getTop30Messages() {
    this.drFeedback.getTop30Messages(this.offset).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.messages = res.result.messages.drMessages;
      this.totalCount = res.result.messages.totalCount;
    });
  }

  // for siganlar
  private getMessage(msgId: string) {
    this.drFeedback.getMessage(msgId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      // on signalr always new msg added
      // this.messages.push(res.result.message);
      this.messages.unshift(res.result.message);
      // when new message added totalCount increased
      this.totalCount += 1;
    });
  }

  nextResults() {
    if (this.offset + 30 < this.totalCount) {
      this.offset += 10;
      this.getTop30Messages();

      return;
    }
  }

  previousResults() {
    // as offset could be 0,30,60...
    if (this.offset !== 0) {
      this.offset -= 30;
      this.getTop30Messages();

      return;
    }
  }

  clearChat() {
    this.dialog.open(YesNoDialogComponent).afterClosed().subscribe(r => {
      if (r) {
        this.drFeedback.clearChat();
        return;
      }
    });
  }
}
