import { Component } from '@angular/core';
import { BaseSettingComponent } from './setting/setting.component';
import { BaseOpenseadragonComponent } from './openseadragon/openseadragon.component';
import { CommonModule } from '@angular/common';
import { SharedImagesComponent } from '../../shared/images/images.component';

@Component({
  selector: 'app-base-layout',
  imports: [CommonModule, BaseOpenseadragonComponent, BaseSettingComponent, SharedImagesComponent],
  standalone: true,
  template: `
   <div class="flex flex-row">
    <app-shared-images class="flex-[0_0_200px] border-r border-[#333]"></app-shared-images>
    <app-base-openseadragon (toggleSetting)="toggleSetting()" class="flex-auto"></app-base-openseadragon>
    <app-base-setting *ngIf="isOpenSetting" (toggleSetting)="toggleSetting()" class="flex-[0_0_350px] border-l border-[#333]"></app-base-setting>
   </div>
  `
})
export class BaseLayoutComponent{
  isOpenSetting = false;

  toggleSetting() {
    this.isOpenSetting = !this.isOpenSetting;
  }
}