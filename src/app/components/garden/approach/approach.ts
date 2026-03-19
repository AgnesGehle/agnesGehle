import { Component } from '@angular/core';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-approach',
  imports: [MatGridListModule, MatListModule, MatIconModule],
  templateUrl: './approach.html',
  styleUrl: './approach.scss',
})
export class Approach {

}
