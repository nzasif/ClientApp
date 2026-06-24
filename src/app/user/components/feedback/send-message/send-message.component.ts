import { Component, OnInit, Input, inject } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { PatFeedbackService } from 'src/app/user/services/pat-feedback.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-send-message',
  templateUrl: './send-message.component.html',
  styleUrls: ['./send-message.component.scss']
})
export class SendMessageComponent implements OnInit {

  @Input() set DrId(id: string) {
    if (id !== null) {
      this.drId.setValue(id);
    }
  }

  inProcess = false;

  constructor(
    private feedbackService: PatFeedbackService,
    private appResponse: AppService,

  ) { }

  //#region sendMessageForm
  sendMessageForm = new FormGroup({
    drId: new FormControl('', {}),
    messageText: new FormControl('', {}),
  });

  get drId() {
    return this.sendMessageForm.get('drId');
  }

  get messageText() {
    return this.sendMessageForm.get('messageText');
  }

  ngOnInit(): void {
  }

  sendMessage() {
    if (this.sendMessageForm.valid) {
      this.inProcess = true;

      this.feedbackService.sendMessage(this.sendMessageForm.value).subscribe(res => {
        if (res.error !== null) {
          this.appResponse.showResponse(res.error.message, 'error', 5);
        }
      });
    }
  }
}
