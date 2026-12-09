import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [ MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle, MatButton ],
  selector: 'app-mat-confirm',
  styleUrl: './mat-confirm.css',
  templateUrl: './mat-confirm.html',
})
export class MatConfirm {
  protected data = inject<{message:string}>(MAT_DIALOG_DATA);
}
