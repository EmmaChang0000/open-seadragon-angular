import { Routes } from '@angular/router';
import { OperateLayoutComponent } from './operate-layout.component';

export const OPERATE_ROUTES: Routes = [
  {
    path: 'openseadragon',
    component: OperateLayoutComponent
  },
  {
    path: '',
    redirectTo: 'openseadragon',
    pathMatch: 'full'
  }
];