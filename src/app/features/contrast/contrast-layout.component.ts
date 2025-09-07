import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContrastTraditionComponent } from './tradition/tradition.component';
import { SharedImagesComponent } from '../../shared/images/images.component';
import { ContrastOpenseadragonComponent } from './openseadragon/openseadragon.component';
import { NavigationArrowsComponent } from '../../shared/navigation-arrows/navigation-arrows.component';

@Component({
  selector: 'app-contrast-layout',
  imports: [CommonModule, ContrastOpenseadragonComponent, ContrastTraditionComponent, SharedImagesComponent, NavigationArrowsComponent],
  standalone: true,
  template: `
   <div class="flex flex-col h-screen w-screen">
    <div class="flex flex-row flex-1">
      <app-shared-images class="flex-[0_0_200px] border-r border-[#333]"></app-shared-images>
      <div class="flex-1 flex">
        <div class="flex-1 border-r border-dashed border-[#333]">
          <div class="p-2 bg-blue-600 text-white text-center font-bold">OpenSeadragon</div>
          <app-contrast-openseadragon class="h-full"></app-contrast-openseadragon>
        </div>
        <div class="flex-1">
          <div class="p-2 bg-green-600 text-white text-center font-bold">IMG 標籤</div>
          <app-contrast-tradition class="h-full"></app-contrast-tradition>
        </div>
      </div>
    </div>
   </div>
   <app-navigation-arrows 
        leftArrowUrl="/introduction/home"
        rightArrowUrl="/introduction/operate">
    </app-navigation-arrows>
  `
})
export class ContrastLayoutComponent{
  
}