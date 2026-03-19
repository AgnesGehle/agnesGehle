import { Component } from '@angular/core';
import { SkillFilter } from '../../components/skill-filter/skill-filter';
import { AboutMeCard } from "../../components/about-me-card/about-me-card";
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-about-me',
  standalone: true,
  imports: [SkillFilter, AboutMeCard, MatIconModule],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {

}
