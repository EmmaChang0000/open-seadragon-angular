import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContrastOpenseadragonComponent } from './openseadragon/openseadragon.component';
import { ContrastTraditionComponent } from './tradition/tradition.component';
import { SharedImagesComponent } from '../../shared/images/images.component';

@Component({
  selector: 'app-contrast-layout',
  imports: [CommonModule, ContrastOpenseadragonComponent, ContrastTraditionComponent, SharedImagesComponent],
  standalone: true,
  template: `
   <div class="flex flex-row">
    <app-shared-images class="flex-[0_0_200px] border-r border-[#333]"></app-shared-images>
    <app-contrast-openseadragon class="flex-auto"></app-contrast-openseadragon>
    <app-contrast-tradition class="flex-[0_0_350px] border-l border-[#333]"></app-contrast-tradition>
   </div>
  `
})
export class ContrastLayoutComponent{
  
}