import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatConfirm } from '../Components/mat-confirm/mat-confirm';

@Directive({
  selector: '[appDeleteCountryConfirm]',
  host: {'(click)': 'onClick()'},
})
export class DeleteCountryConfirm {

  question = input( '', {alias: 'appDeleteCountryConfirm' } );
  confirmed = output();
  private dialog = inject(MatDialog);
  protected onClick() {
    this.dialog
      .open(MatConfirm, { data: { message: this.question() } })
      .afterClosed()
      .subscribe((ok) => {
        if (ok===true) this.confirmed.emit();
      });
  }
}
