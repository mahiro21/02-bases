import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page.component';
import { HeroPageComponent } from './pages/hero/hero-page.component';
import { OverwatchPageComponent } from './pages/overwatch-page/overwatch-page';
import { Overwatch2PageComponent } from './pages/overwatch-2-page/overwatch-2-page';

export const routes: Routes = [
  {
    path: '',
    component: CounterPageComponent,
  },
  {
    path: 'hero',
    component: HeroPageComponent
  },
  {
path: 'overwatch',
component: OverwatchPageComponent
  },
  {
path: 'overwatch2',
component: Overwatch2PageComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
