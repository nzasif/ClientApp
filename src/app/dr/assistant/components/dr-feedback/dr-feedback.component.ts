import { Component, OnInit } from '@angular/core';
import { FeedbackSignalRService } from '../../services/signal-r/feedback-signal-r.service';

@Component({
  selector: 'app-dr-feedback',
  templateUrl: './dr-feedback.component.html',
  styleUrls: ['./dr-feedback.component.scss']
})
export class DrFeedbackComponent implements OnInit {

  constructor(
    private feedbackSignalr: FeedbackSignalRService,
  ) {
    feedbackSignalr.connectToHub();
  }

  ngOnInit(): void {
  }

}
