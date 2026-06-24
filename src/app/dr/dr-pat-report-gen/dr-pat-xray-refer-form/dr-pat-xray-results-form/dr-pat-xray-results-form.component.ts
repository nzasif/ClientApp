import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PatXrayFilterService } from 'src/app/dr/services/form-input-filters/pat-xray-filter.service';
import { XrayService } from 'src/app/dr/services/xray.service';
import { XrayViewModel } from 'src/app/dr/models/xray-models';
import { XraySubmitModel } from 'src/app/dr/xray-staff/models/xray-staff-models';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-dr-pat-xray-results-form',
  templateUrl: './dr-pat-xray-results-form.component.html',
  styleUrls: ['./dr-pat-xray-results-form.component.scss']
})
export class DrPatXrayResultsFormComponent implements OnInit {

  inProcess = false;

  constructor(
    private xrayFormFilter: PatXrayFilterService,
    private xrayService: XrayService,
    private appResponse: AppService,

    private dialogRef: MatDialogRef<DrPatXrayResultsFormComponent>,
    @Inject(MAT_DIALOG_DATA) private data: any
  ) { }

  // @Input() reportId: string;

  // this has to be submitted or updated
  xrayView: XrayViewModel;
  xraySubmitModel: XraySubmitModel;

  msg: string;
  // filteredXrayResults: Observable<string[]>;

  ngOnInit(): void {
    this.xrayService.getPatXray(this.data.xrayId).then(x => {
      this.xrayView = x;
      this.xraySubmitModel = {
        xrayId: x.xrayId,
        patReportId: x.patReportId,
        attachmentFile: undefined,
        xrayFee: x.xrayFee,
        xrayResult: x.xrayResult
      };
    });
  }

  handleAttachmentFile(files: FileList) {
    if (files.length > 0) {
      // here checks can also be performed like file size, type etc.
      this.xraySubmitModel.attachmentFile = files.item(0);
    }
  }

  submitXray() {
    // save the file local url to a link
    if (this.xraySubmitModel.xrayResult === null) {
      this.appResponse.showResponse('Result is empty.', 'error', 5);
      return;
    }

    this.inProcess = true;

    this.xrayService.submitPatXray(this.xraySubmitModel).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }

      this.dialogRef.close(true);
    });
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
