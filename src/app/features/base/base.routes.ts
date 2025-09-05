import { Routes } from '@angular/router';
import { BaseLayoutComponent } from './base-layout.component';

export const BASE_ROUTES: Routes = [
  {
    path: 'openseadragon',
    component: BaseLayoutComponent
  },
  {
    path: '',
    redirectTo: 'openseadragon',
    pathMatch: 'full'
  }
];