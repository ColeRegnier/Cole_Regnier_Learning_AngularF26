import { Component, computed, inject, signal } from '@angular/core';
import { Country } from '../../Shared/Models/country';
import { CountryListItem } from '../country-list-item/country-list-item';
import {ContentEvent} from '../../Shared/Models/content-event';
import { CountryService} from '../../Services/country';
import { COUNTRY_CONFIG } from '../../Shared/country-config';
import { PercentPipe, TitleCasePipe } from '@angular/common';
import { CountryDirective } from '../../directives/country-directive';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  imports: [CountryListItem, PercentPipe, CountryDirective, MatProgressSpinner, MatPaginator],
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
  protected snackBar= inject(MatSnackBar);
  protected onContentEvent($event: ContentEvent) {
    console.log('=== $event: ' + $event + ' ===');
    if ($event.action === 'accept-independence') {
      console.log('Accept Independence');
    } else if ($event.action === 'deny-independence') {
      console.log('Deny Independence');
    } else if ($event.action === 'select') {
      this.snackBar.open(`${$event.name} deleted`, 'close', {duration: 400});
      console.log('Selected:', $event.name);
      this.countryService.removeCountry($event.name);
    }
  }

  protected pageIndex = signal(0);
  protected pageSize = signal(10);
  protected pageSizeOptions = [5, 10, 25];
  //slicing the full list
  protected pagedCountries = computed(() => {
    let total = this.countryList().length;
    // last page
    // minus 1 cause the paginateroror starts at 0 like an array
    let lastPage = Math.max(0, Math.ceil(total / this.pageSize()) - 1);
    //first page
    let start = Math.min(this.pageIndex(), lastPage) * this.pageSize();
    // returns the sliced page from start to start+ page size;
    return this.countryList().slice(start, start + this.pageSize());
  });
  protected onPage(e: PageEvent) {
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
  }
}
