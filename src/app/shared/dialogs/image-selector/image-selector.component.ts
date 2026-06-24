import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ProfileManageService } from '../../services/profile-manage.service';

@Component({
  selector: 'app-image-selector',
  templateUrl: './image-selector.component.html',
  styleUrls: ['./image-selector.component.scss']
})
export class ImageSelectorComponent implements OnInit {

  constructor(
    private matDialogRef: MatDialogRef<ImageSelectorComponent>,
    private manageProfile: ProfileManageService
  ) { }

  img: File;
  message: string;

  ngOnInit(): void {
  }

  setProfilePic() {
    if (this.img !== undefined && this.img !== null) {
      this.matDialogRef.close(this.img);
      // this.manageProfile.setProfilePic(this.img)
      // .subscribe(res => {
      //   if (res.error !== null) {
      //     this.message = res.error.message;
      //   }
      // });
          // // just for now
          // const reader = new FileReader();
          // reader.onload = (e: any) => {
          //   this.drDetailView.profilePicUri = e.target.result;
          //   console.log(e.target);
          // };

          // reader.readAsDataURL(img);
    }
  }

  // close() {
  //   this.matDialogRef.close(null);
  // }

  handleFile(files: FileList) {
    this.img = files.item(0);
  }

  // uploadImg() {
  //   if (this.img !== undefined) {
  //     this.matDialogRef.close(this.img);
  //   }
  // }
}
