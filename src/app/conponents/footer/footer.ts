import { Component } from '@angular/core';
import { DateTime } from 'luxon';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  /** Variavel para apresentar o tempo sistema */
  localDate: string = DateTime.now().toFormat("dd/MM/yyyy");
  localDate2: DateTime<true> = DateTime.now();
  localDate3: typeof DateTime = DateTime;

}