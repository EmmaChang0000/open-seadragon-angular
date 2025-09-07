import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultiLayerOpenseadragonComponent } from './openseadragon/openseadragon.component';

@Component({
  selector: 'app-multi-layer-layout',
  imports: [CommonModule, MultiLayerOpenseadragonComponent],
  standalone: true,
  template: `
    <div class="h-screen bg-gray-50">
      <app-multi-layer-openseadragon class="h-full"></app-multi-layer-openseadragon>
    </div>
  `
})
export class MultiLayerLayoutComponent {
  
}
