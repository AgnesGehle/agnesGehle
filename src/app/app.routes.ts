import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutMe } from './pages/about-me/about-me';
import { Garden } from './pages/garden/garden';

export const routes: Routes = [
  { path: '', redirectTo: 'hallo', pathMatch: 'full' },
  { path: 'hallo', component: Home },
  { path: 'das-bin-ich', component: AboutMe },
  { path: 'herzensprojekt', component: Garden },
];
