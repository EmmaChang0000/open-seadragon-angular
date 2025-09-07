import { Routes } from '@angular/router';
import { MultiLayerLayoutComponent } from './multi-layer-layout.component';

export const MULTI_LAYER_ROUTES: Routes = [
  {
    path: 'openseadragon',
    component: MultiLayerLayoutComponent
  },
  {
    path: '',
    redirectTo: 'openseadragon',
    pathMatch: 'full'
  }
];
