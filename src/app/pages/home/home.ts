import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListItemTitle, MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatListModule, MatListItemTitle, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
