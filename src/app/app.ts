import { Component, signal } from '@angular/core';

import { Header } from './conponents/header/header';
import { Main } from './conponents/main/main';
import { Footer } from './conponents/footer/footer';


@Component({
  selector: 'app-root',
  imports: [Header, Main, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Aula03');
}
