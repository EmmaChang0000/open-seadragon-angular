import { Component } from '@angular/core';
import { SharedSettingComponent } from '../../shared/setting/setting.component';
import { OperateOpenseadragonComponent } from './openseadragon/openseadragon.component';
import { CommonModule } from '@angular/common';
import { SharedImagesComponent } from '../../shared/images/images.component';

@Component({
  selector: 'app-operate-layout',
  imports: [CommonModule, OperateOpenseadragonComponent, SharedSettingComponent, SharedImagesComponent],
  standalone: true,
  template: `
   <div class="flex flex-row h-screen w-screen">
    <app-shared-images class="flex-[0_0_250px] border-r border-[#333]"></app-shared-images>
    <app-operate-openseadragon (toggleSetting)="toggleSetting()" class="flex-auto"></app-operate-openseadragon>
    <app-shared-setting *ngIf="isOpenSetting" (toggleSetting)="toggleSetting()" class="flex-[0_0_300px] border-l border-dashed border-[#333]"></app-shared-setting>
   </div>
  `
})
export class OperateLayoutComponent{
  isOpenSetting = false;

  toggleSetting() {
    this.isOpenSetting = !this.isOpenSetting;
  }
}