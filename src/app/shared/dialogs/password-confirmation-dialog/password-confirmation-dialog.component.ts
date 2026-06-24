import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-password-confirmation-dialog',
  templateUrl: './password-confirmation-dialog.component.html',
  styleUrls: ['./password-confirmation-dialog.component.scss']
})
export class PasswordConfirmationDialogComponent implements OnInit {

  constructor(
    private matDialogRef: MatDialogRef<PasswordConfirmationDialogComponent>
  ) { }

  password = null;

  ngOnInit(): void {
  }

  confirm() {
    if (this.password !== null) {
      this.matDialogRef.close(this.password);
    }
  }

  cancel() {
    this.matDialogRef.close(false);
  }
}
