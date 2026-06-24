import { Component, OnInit, Input } from '@angular/core';
import { ProfileManageService } from 'src/app/shared/services/profile-manage.service';
import { AppService } from 'src/app/shared/services/app.service';

@Component({
  selector: 'app-set-profile-pic',
  templateUrl: './set-profile-pic.component.html',
  styleUrls: ['./set-profile-pic.component.scss']
})
export class SetProfilePicComponent implements OnInit {

  imgTypes = [
    'image/png',
    'image/jpg',
    'image/jpeg'
  ];

  inProcess = false;

  constructor(
    private manageProfile: ProfileManageService,
    private appResponse: AppService
  ) { }

  // to show old profile pic (not yet used)
  @Input() profilePicUri: string;

  img: File;

  ngOnInit(): void {
  }

  setProfilePic() {
    if (this.img === undefined || this.img === null) {
      this.appResponse.showResponse('Please choose an image', 'error', 5);
      return;
    }

    if (this.img.size > 1000000) {
      console.log(this.img.size);
      this.appResponse.showResponse('image size should not exceeds than 1mb', 'error', 5);
      return;
    }

    if (!this.imgTypes.includes(this.img.type)) {
      this.appResponse.showResponse('Only png, jpeg, jpg formates are allowed.', 'error', 5);
      return;
    }

    this.inProcess = true;

    this.manageProfile.setProfilePic(this.img).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.appResponse.showResponse(res.error.message, 'error', 5);
        return;
      }
      this.appResponse.showResponse('Successfully uploaded', 'success', 5);
      // do updateUI
    });
    // // just for now
    // const reader = new FileReader();
    // reader.onload = (e: any) => {
    //   this.drDetailView.profilePicUri = e.target.result;
    //   console.log(e.target);
    // };

    // reader.readAsDataURL(img);
  }

  handleFile(files: FileList) {
    this.img = files.item(0);
  }

}
