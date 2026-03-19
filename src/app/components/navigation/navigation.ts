import { Component } from '@angular/core';
import { MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { NavLink } from '../../interfaces/nav-link';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [MatTabsModule, RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation {
  links: NavLink[] = [
    {label: 'Hallo', path: '/hallo'},
    { label: 'Das bin ich', path: '/das-bin-ich' },
    { label: 'Mein Herzensprojekt', path: '/herzensprojekt' }
  ];
}
