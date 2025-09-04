import { Routes } from '@angular/router';
import { IntroductionHomeComponent } from './home/home.component';

export const INTRODUCTION_ROUTES: Routes = [
  {
    path: 'home',
    component: IntroductionHomeComponent
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }
];