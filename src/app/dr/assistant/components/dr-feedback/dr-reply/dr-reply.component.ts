import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { DrFeedbackService } from '../../../services/dr-feedback.service';

@Component({
  selector: 'app-dr-reply',
  templateUrl: './dr-reply.component.html',
  styleUrls: ['./dr-reply.component.scss']
})
export class DrReplyComponent implements OnInit {

  constructor(
    private drFeedbackService: DrFeedbackService,
    @Inject(MAT_DIALOG_DATA) private data: any,
    private dialogRef: MatDialogRef<DrReplyComponent>
  ) { }

  msgText = null;
  error = null;

  //#region drReplyForm
  drReplyForm = new FormGroup({
    messageId: new FormControl('', {}),
    replyText: new FormControl('', {
      validators: [Validators.required]
    }),
  });

  get messageId() {
    return this.drReplyForm.get('messageId');
  }

  get replyText() {
    return this.drReplyForm.get('replyText');
  }

  ngOnInit(): void {
    if (this.data.msgId === null) {
      this.dialogRef.close(null);
      return;
    }

    this.messageId.setValue(this.data.msgId);
    this.msgText = this.data.msgText;
  }

  doReply() {
    if (this.drReplyForm.invalid) {
      this.error = 'Please write something or cancel';
      return;
    }

    this.drFeedbackService.doReply(this.drReplyForm.value).subscribe(res => {
      if (res.error !== null) {
        this.error = res.error.message;
        return;
      }

      this.dialogRef.close(res.result.replyId);
    });
  }
}
