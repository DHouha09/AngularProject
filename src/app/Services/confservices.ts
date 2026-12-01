import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class Confservices {
  listConfs: Conference[] = [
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
  
    size(){
      return this.listConfs.length;
    }
}
