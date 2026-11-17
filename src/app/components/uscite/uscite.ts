import { Component, inject } from '@angular/core';
import { State } from '../../core/state';

@Component({
  imports: [],
  selector: 'app-uscite',
  styleUrl: './uscite.css',
  templateUrl: './uscite.html',
})
export class Uscite {
  private readonly budget = inject(State);

  protected sub(input: HTMLInputElement) {
    this.budget.addUscita(input.valueAsNumber);
    input.value = "";
  }
}
