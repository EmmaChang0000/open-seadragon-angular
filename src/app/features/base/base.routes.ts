import { Routes } from '@angular/router';
import { BaseZoomComponent } from './zoom/zoom.component';

export const BASE_ROUTES: Routes = [
  {
    path: 'zoom',
    component: BaseZoomComponent
  },
  {
    path: '',
    redirectTo: 'zoom',
    pathMatch: 'full'
  }
];