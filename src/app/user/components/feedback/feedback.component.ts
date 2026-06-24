import { Component, OnInit } from '@angular/core';
import { PatConversationViewModel } from '../../models/pat-feedback-models';
import { PatFeedbackService } from '../../services/pat-feedback.service';
import { ActivatedRoute } from '@angular/router';
import { PatFeedbackSignalRService } from '../../services/signal-r/pat-feedback-signal-r.service';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.scss']
})
export class FeedbackComponent implements OnInit {

  drId = null;

  constructor(
    private feedbackService: PatFeedbackService,
    private patSignalr: PatFeedbackSignalRService,
    private route: ActivatedRoute
  ) {
    patSignalr.connectToHub();
   }

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      if (p.has('drId')) {
        this.drId = p.get('drId');
      }
    });
  }
}
