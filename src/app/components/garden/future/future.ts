import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSliderModule } from '@angular/material/slider';

@Component({
  selector: 'app-future',
  imports: [MatSliderModule, FormsModule],
  templateUrl: './future.html',
  styleUrl: './future.scss',
})
export class Future {
 readonly opacity = signal(0);
}
