import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatGridListModule,} from '@angular/material/grid-list';
import { SkillTile } from '../../interfaces/skill-tile';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-skill-filter',
  standalone: true,
  imports: [CommonModule, MatGridListModule, MatButtonToggleGroup, MatButtonToggle, MatButtonModule, FormsModule],
  templateUrl: './skill-filter.html',
  styleUrl: './skill-filter.scss',
})

export class SkillFilter {
  readonly tiles = signal<SkillTile[]>([]);
  selectedSkill = 'frontend';

  constructor() {
    this.filterSkills('frontend');
  }

  filterSkills(value:string) {
    switch(value) {
      case 'frontend':{
          this.tiles.set([
            {text: 'HTML', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'SCSS', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'JavaScript', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Angular', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Barrierefreiheit', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Crossbrowser-Kompatibilität', cols: 6, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'HTML-Emails', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Responsive-Design', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'}
          ]);
          break;
      } 

      case 'design':{
          this.tiles.set([
            {text: 'Screendesign', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Bildbearbeitung', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Figma', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Icons', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Scribbles', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Logogestaltung', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Barrierefreiheit', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Adobe Creative Suite', cols: 6, rows: 1, color: 'var(--mat-sys-secondary-container)'}
          ]);
          break;
      } 

      case 'softskills':{
          this.tiles.set([
            {text: 'Kommunikationsfähigkeit', cols: 6, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Teamplayer', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Kreativität', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Loyalität', cols: 2, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Begeisterungsfähigkeit', cols: 6, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Ideenreichtum', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
            {text: 'Zuverlässigkeit', cols: 3, rows: 1, color: 'var(--mat-sys-secondary-container)'},
          ]);
          break;
      } 
    };
  }

}
