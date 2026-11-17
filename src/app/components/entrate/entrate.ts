import { Component, inject } from '@angular/core';
import { State } from '../../core/state';

@Component({
  imports: [],
  selector: 'app-entrate',
  styleUrl: './entrate.css',
  templateUrl: './entrate.html',
})
export class Entrate {

  private readonly budget = inject(State);

  protected add(input: HTMLInputElement) {
    this.budget.addEntrata(input.valueAsNumber);
    input.value = '';
  }
}
