import { Component, computed, inject } from '@angular/core';
import { Country } from '../../Shared/Models/country';
import { CountryListItem } from '../country-list-item/country-list-item';
import {ContentEvent} from '../../Shared/Models/content-event';
import { CountryService} from '../../Services/country';
import { COUNTRY_CONFIG } from '../../Shared/country-config';
import { PercentPipe, TitleCasePipe } from '@angular/common';
import { CountryDirective } from '../../directives/country-directive';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
@Component({
  imports: [CountryListItem, PercentPipe, CountryDirective, MatProgressSpinner],
  selector: 'app-country-list',
  styleUrl: './country-list.css',
  templateUrl: './country-list.html',
})
export class CountryList {
  protected config = inject(COUNTRY_CONFIG);
  private countryService = inject(CountryService);
  protected countryList = this.countryService.countryList;
  isLoading = this.countryService.isLoading;
  error = this.countryService.error;
  protected countriesSorted = this.countryService.secondComputed;
  protected countryListConfig = this.countryService.countryListConfig;
  protected onContentEvent($event: ContentEvent) {
    console.log('=== $event: ' + $event + ' ===');
    if ($event.action === 'accept-independence') {
      console.log('Accept Independence');
    } else if ($event.action === 'deny-independence') {
      console.log('Deny Independence');
    } else if ($event.action === 'select') {
      console.log('Selected:', $event.name);
      this.countryService.removeCountry($event.name);
    }
  }
}
