import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { BioEntry } from '../../interfaces/bio-entry';

@Component({
  selector: 'app-about-me-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './about-me-card.html',
  styleUrl: './about-me-card.scss',
})

export class AboutMeCard {
  readonly bioEntries: BioEntry[] = [
  { label: 'Gattung', value: 'Homo Frontalis' },
  { label: 'Spezies', value: 'Developer Creative' },
  { label: 'Subspezies', value: 'Technica Esthetica' },
  { label: 'Besondere Merkmale', value: 'Kurzhaar & Brille' },
  { label: 'Habitat', value: 'Frontend-Entwicklung & heimischer Garten' },
  { label: 'Ökosystem', value: 'Angular, TypeScript, HTML, SCSS, Figma' },
  { label: 'Werkzeuge', value: 'Maus, Rechner, Zeichentablett, Zollstock, Zettel & Stift, Schaufel & Spaten' },
  { label: 'Triebkraft', value: 'Kaffee, Matcha Latte, Team-Arbeit, Ruhezonen' },
  { label: 'Spezialgebiet', value: 'Entwurf & Umsetzung im Frontend und im Garten' },
  { label: 'Multitasking-Faktor', value: 'Zwei Power-Mädels zuhause' },
  { label: 'Fokus & Priorisierung', value: 'Arbeit in einem tollen Team & glückliche Familie' },
  { label: 'Langfristige Evolution', value: 'Angular Senior-Level & ein fertiges Holzdeck' }
];}
