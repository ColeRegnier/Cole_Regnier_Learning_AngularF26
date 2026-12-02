import { Directive, input, output } from '@angular/core';

@Directive({
  selector: '[appDeleteCountryConfirm]',
  host: {'(click)': 'onClick()'},
})
export class DeleteCountryConfirm {

  question = input( '', {alias: 'appDeleteCountryConfirm' } );
  confirmed = output();

  protected onClick() {
    if (confirm(this.question()|| 'Do you really want to?')){
      this.confirmed.emit();
    }
  }
}
