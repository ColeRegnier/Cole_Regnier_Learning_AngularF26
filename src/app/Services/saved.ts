import { effect, inject, Service, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

function load(): string[]{
  try {
    const raw = localStorage.getItem('countryApp.saved');
    if (raw == null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
@Service()
// why does guard automatically append guard to the name but service doesnt. i feel like i am going crazy
export class Saved {
  private snackBar = inject(MatSnackBar);
  private save = signal(load());
  readonly saved = this.save.asReadonly();

  constructor() {
    effect(() => {
      const names  = this.saved();
      try {
        localStorage.setItem('countryApp.saved', JSON.stringify(names));
      } catch {
        // empty so that the app keeps running on an exception
      }
    });
  }
  toggle(name:string) {
    // using update so the signal gets changed and the effect reruns.
    // list.filter only runs if includes(id) is true
    // else it just creats a new list with the name at the end this is good cause the effect will also be called instead of modify the original array which wouldnt.
    let wasSaved = this.isSaved(name);
    this.save.update(list=>list.includes(name)?list.filter(item=>item !== name) :[...list,name]);
    this.snackBar.open(wasSaved ? `${name} removed from saved` :`${name} saved`, 'close' , {duration: 400});
  }
  isSaved(name:string) {
    return this.saved().includes(name);
  }
}
