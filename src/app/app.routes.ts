// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout.component';
import { INTRODUCTION_ROUTES } from './features/introduction/introduction.routes';
import { CONTRAST_ROUTES } from './features/contrast/contrast.routes';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {
                path: 'introduction',
                children: INTRODUCTION_ROUTES
            },
            {
                path: 'plugin',
                loadChildren: () => import('./features/plugin/plugin.routes').then(m => m.PLUGIN_ROUTES)
            },
            {
                path: 'base',
                loadChildren: () => import('./features/base/base.routes').then(m => m.BASE_ROUTES)
            },
            {
                path: 'contrast',
                loadChildren: () => import('./features/contrast/contrast.routes').then(m => m.CONTRAST_ROUTES)
            },
            { path: '', redirectTo: '/introduction', pathMatch: 'full' }
        ]
    }
];