import { Routes } from '@angular/router';
import { PluginTestComponent } from './test/test.component';

export const PLUGIN_ROUTES: Routes = [
  {
    path: 'test',
    component: PluginTestComponent
  },
  {
    path: '',
    redirectTo: 'test',
    pathMatch: 'full'
  }
];