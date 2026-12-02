import { Component, inject, computed } from '@angular/core';
import { Saved } from '../../Services/saved';
import { CountryService } from '../../Services/country';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-saved-list',
  styleUrl: './saved-list.css',
  templateUrl: './saved-list.html',
})
export class SavedList {
  private savedService = inject(Saved);
  private countryService = inject(CountryService);
  // looking up each name in the service list and skipping all that no longer exist
  protected savedCountries = computed(() =>
    this.savedService
      .saved()
      .map((name) => this.countryService.getByName(name))
      .filter((country) => country !== undefined),
  );
}
