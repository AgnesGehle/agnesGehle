import { Component } from '@angular/core';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-challenges',
  imports: [MatGridListModule, MatListModule, MatIconModule],
  templateUrl: './challenges.html',
  styleUrl: './challenges.scss',
})
export class Challenges {

}
