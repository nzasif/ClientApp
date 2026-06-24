import { Component, OnInit, Input } from '@angular/core';
import { PatConversationViewModel } from 'src/app/user/models/pat-feedback-models';
import { PatFeedbackService } from 'src/app/user/services/pat-feedback.service';
import { ActivatedRoute } from '@angular/router';
import { AppService } from 'src/app/shared/services/app.service';
import { MatDialog } from '@angular/material/dialog';
import { SendMessageComponent } from '../send-message/send-message.component';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-conversation',
  templateUrl: './conversation.component.html',
  styleUrls: ['./conversation.component.scss']
})
export class ConversationComponent implements OnInit {

  @Input() set DrId(drId: string) {
    if (drId !== null) {
      this.getConversation(drId);
      this.drId = drId;
    }
  }

  drId = null;
  conversation: PatConversationViewModel = null;
  inProcess = false;

  constructor(
    private feedbackService: PatFeedbackService,
    private appResponse: AppService,
    private dialog: MatDialog
  ) { }

  sendMessageForm = new FormGroup({
    drId: new FormControl('', {}),
    messageText: new FormControl('', {}),
  });

  get drId2() {
    return this.sendMessageForm.get('drId');
  }

  get messageText() {
    return this.sendMessageForm.get('messageText');
  }

  ngOnInit(): void {
    this.feedbackService.updateConversationSubject.subscribe(() => {
      this.getConversation(this.drId);
    });
  }

  deleteMessage(msgId) {
    this.feedbackService.deleteMessage(msgId, this.drId).subscribe(res => {
      if (res.error !== null) {
        if (res.error.type === '404') {
          this.conversation.patMessages = this.conversation.patMessages.filter(m => m.messageId !== msgId);
          return;
        }
        this.appResponse.showResponse(res.error.message, 'error', 5);
      }

      this.conversation.patMessages = this.conversation.patMessages.filter(m => m.messageId !== msgId);
    });
  }

  private getConversation(drId) {
    this.feedbackService.getConversation(drId).subscribe(res => {
      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      this.conversation = res.result.conversation;
    });
  }

  sendMessage2() {
    this.drId2.setValue(this.drId);

    if (this.sendMessageForm.valid) {
      this.inProcess = true;

      this.feedbackService.sendMessage(this.sendMessageForm.value).subscribe(res => {
        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 5);
          return;
        }

      this.getConversation(this.drId);
      });
    }
  }
}
