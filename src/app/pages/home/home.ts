import { Component, inject } from '@angular/core';
import { State } from '../../core/state';
import { Entrate } from '../../components/entrate/entrate';
import { Uscite } from '../../components/uscite/uscite';

@Component({
  imports: [Entrate, Uscite],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly budget = inject(State);


}
