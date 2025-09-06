import { Routes } from '@angular/router';
import { ContrastLayoutComponent } from './contrast-layout.component';

export const CONTRAST_ROUTES: Routes = [
  {
    path: 'openseadragon',
    component: ContrastLayoutComponent
  },
  {
    path: '',
    redirectTo: 'openseadragon',
    pathMatch: 'full'
  }
];