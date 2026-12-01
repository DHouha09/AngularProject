
import { Component, inject } from '@angular/core';
import { Confservices } from '../../Services/confservices';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  service = inject(Confservices);

  length = this.service.size();

  links = [
    { name: 'Accueil', url: '#' },
    { name: 'Profil', url: '#profil' },
    { name: 'Conférences', url: '#conference-list' },
    { name: 'Détail', url: '#conference-details' },
    { name: 'Amis', url: '#amis' },
    { name: 'Notifications', url: '#notifications' }
  ];

}
