// src/app/layout/main-layout.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutFooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, LayoutFooterComponent],
  template: `
    <main>
      <router-outlet></router-outlet>
    </main>
    <app-layout-footer></app-layout-footer>
  `
})
export class MainLayoutComponent {}