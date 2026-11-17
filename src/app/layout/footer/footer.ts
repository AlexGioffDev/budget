import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [DatePipe],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  readonly currentYear = new Date();
}
