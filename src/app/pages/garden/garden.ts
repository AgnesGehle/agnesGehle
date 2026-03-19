import { Component } from '@angular/core';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatListModule } from "@angular/material/list";
import { Overview } from "../../components/garden/overview/overview";
import { Requirements } from "../../components/garden/requirements/requirements";
import { Challenges } from '../../components/garden/challenges/challenges';
import { Approach } from '../../components/garden/approach/approach';
import { Pergola } from '../../components/garden/pergola/pergola';
import { Impressions } from '../../components/garden/impressions/impressions';
import { Future } from "../../components/garden/future/future";

@Component({
  selector: 'app-garden',
  standalone: true,
  imports: [MatGridListModule, MatListModule, Overview, Requirements, Challenges, Approach, Pergola, Impressions, Future],
  templateUrl: './garden.html',
  styleUrl: './garden.scss',
})
export class Garden {

}
