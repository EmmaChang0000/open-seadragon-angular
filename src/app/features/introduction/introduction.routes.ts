import { Routes } from '@angular/router';
import { IntroductionHomeComponent } from './home.component';
import { IntroductionOperateComponent } from './operate.component';
import { IntroductionFinalComponent } from './final.component';

export const INTRODUCTION_ROUTES: Routes = [
  {
    path: 'home',
    component: IntroductionHomeComponent
  },
  {
    path: 'operate',
    component: IntroductionOperateComponent
  },
  {
    path: 'final',
    component: IntroductionFinalComponent
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }
];