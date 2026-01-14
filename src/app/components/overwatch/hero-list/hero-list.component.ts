import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'overwatch-hero-list',
  imports: [],
  templateUrl: './hero-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroListComponent {
characters: any = input.required();
listName = input.required();

}
