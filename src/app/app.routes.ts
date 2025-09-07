import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout.component';
import { INTRODUCTION_ROUTES } from './features/introduction/introduction.routes';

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
                path: 'operate',
                loadChildren: () => import('./features/operate/operate.routes').then(m => m.OPERATE_ROUTES)
            },
            {
                path: 'contrast',
                loadChildren: () => import('./features/contrast/contrast.routes').then(m => m.CONTRAST_ROUTES)
            },
            {
                path: 'multi-layer',
                loadChildren: () => import('./features/multi-layer/multi-layer.routes').then(m => m.MULTI_LAYER_ROUTES)
            },
            { path: '', redirectTo: '/introduction', pathMatch: 'full' }
        ]
    }
];