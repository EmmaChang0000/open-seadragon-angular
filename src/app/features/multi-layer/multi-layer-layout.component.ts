import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultiLayerOpenseadragonComponent } from './openseadragon/openseadragon.component';
import { SharedSettingComponent } from '../../shared/setting/setting.component';

@Component({
  selector: 'app-multi-layer-layout',
  imports: [CommonModule, MultiLayerOpenseadragonComponent, SharedSettingComponent],
  standalone: true,
  template: `
    <div class="flex flex-row h-screen w-screen">
      <app-multi-layer-openseadragon class="h-full w-full" (toggleSetting)="toggleSetting()"></app-multi-layer-openseadragon>
      <app-shared-setting *ngIf="isOpenSetting" (toggleSetting)="toggleSetting()" class="flex-[0_0_300px] border-l border-dashed border-[#333]"></app-shared-setting>
    </div>
  `
})
export class MultiLayerLayoutComponent {
  isOpenSetting = false;

  toggleSetting() {
    this.isOpenSetting = !this.isOpenSetting;
  }
}
