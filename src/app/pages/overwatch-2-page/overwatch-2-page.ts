import { Component, inject } from '@angular/core';
import { HeroAddComponent } from "../../components/overwatch/hero-add.component/hero-add.component";
import { HeroListComponent } from "../../components/overwatch/hero-list/hero-list.component";
import type { Character } from '../../interfaces/character.interface';
import { OverwatchService } from '../../services/overwatch.service';



@Component({
  selector: 'overwatch-2-page',
  imports: [HeroListComponent, HeroAddComponent],
  templateUrl: './overwatch-2-page.html',
})
export class Overwatch2PageComponent {
  public overwatchService = inject(OverwatchService);
}
