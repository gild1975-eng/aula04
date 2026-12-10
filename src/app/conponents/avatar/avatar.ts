import { Component } from '@angular/core';

@Component({
  selector: 'app-avatar',
  imports: [],
  templateUrl: './avatar.html',
  styleUrl: './avatar.css',
})
export class Avatar {
  localNome: string = 'Cristóvão';
  localImage: string = 'public/img/avatar.png'; /**  quer dizer que não foi inicializado */

  logout() {
    console.log('Foi deslogado');
  }
  

}
