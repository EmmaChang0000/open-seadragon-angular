import { Component } from '@angular/core';
import { BaseSettingComponent } from './setting/setting.component';
import { BaseImagesComponent } from './images/images.component';
import { BaseOpenseadragonComponent } from './openseadragon/openseadragon.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-base-layout',
  imports: [CommonModule, BaseImagesComponent, BaseOpenseadragonComponent, BaseSettingComponent],
  standalone: true,
  template: `
   <div class="flex flex-row">
    <app-base-images class="flex-[0_0_200px] border-r border-[#333]"></app-base-images>
    <app-base-openseadragon (toggleSetting)="toggleSetting()" class="flex-auto"></app-base-openseadragon>
    <app-base-setting *ngIf="isOpenSetting" (toggleSetting)="toggleSetting()" class="flex-[0_0_200px] border-l border-[#333]"></app-base-setting>
   </div>
  `
})
export class BaseLayoutComponent{
  isOpenSetting = false;

  toggleSetting() {
    this.isOpenSetting = !this.isOpenSetting;
  }
}