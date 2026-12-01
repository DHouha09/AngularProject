
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Conference } from '../../models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ConferenceDetails
  ],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {

  // Liste des conférences
  conferences: Conference[] = [
    {
      id: 1,
      titre: 'Angular pour les débutants',
      description: 'Introduction au framework Angular.',
      date: '2026-12-15',
      lieu: 'Tunis',
      places: 20
    },
    {
      id: 2,
      titre: 'Développement Web',
      description: 'Les bases du développement Web moderne.',
      date: '2026-12-20',
      lieu: 'Sousse',
      places: 15
    },
    {
      id: 3,
      titre: 'Intelligence artificielle',
      description: 'Découverte de l’intelligence artificielle.',
      date: '2026-12-25',
      lieu: 'Sfax',
      places: 8
    }
  ];

  // Recherche
  searchText: string = '';

  // Conférence sélectionnée
  selectedConference: Conference | null = null;

  // Liste filtrée
  get filteredConferences(): Conference[] {
    return this.conferences.filter(conference =>
      conference.titre.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // Sélectionner une conférence
  selectConference(conference: Conference): void {
    this.selectedConference = conference;
  }

  // Calculer les places restantes
  getRemainingPlaces(conference: Conference): number {
    return conference.places;
  }

  // Inscription
 register(conference: Conference): void {
  if (conference.places > 0) {
    conference.places--;

    alert(
      'Inscription réussie à la conférence : ' +
      conference.titre
    );
  }
}

}
