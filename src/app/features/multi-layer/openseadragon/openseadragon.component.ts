import { Component, OnInit, OnDestroy, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import OpenSeadragon from 'openseadragon';
import { OpenSeadragonImagesService } from '../../../service/openseadragon-images.service';
import { OpenSeadragonSettingService } from '../../../service/openseadragon-setting.service';
import { IOpenSeadragonImages } from '../../../model/openSeadragon-images';
import { Subscription } from 'rxjs';
import { filter, take } from 'rxjs/operators';

interface LayerControl {
  name: string;
  opacity: number;
  visible: boolean;
  imageData: IOpenSeadragonImages;
}

interface Scenario {
  name: string;
  description: string;
  layers: IOpenSeadragonImages[];
}

@Component({
  selector: 'app-multi-layer-openseadragon',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './openseadragon.component.html',
  styleUrls: ['./openseadragon.component.css']
})
export class MultiLayerOpenseadragonComponent implements OnInit, OnDestroy {
  private imagesService = inject(OpenSeadragonImagesService);
  private settingService = inject(OpenSeadragonSettingService);
  private subscription = new Subscription();

  viewer: OpenSeadragon.Viewer | null = null;
  currentScenario = 0;
  currentLayers: LayerControl[] = [];
  statusMessage: string = '初始化中...';
  availableImages: IOpenSeadragonImages[] = [];

  scenarios: Scenario[] = [];

  constructor(private ngZone: NgZone) {}

  ngOnInit() {
    // 取得可用的圖片資料
    this.imagesService.images$.pipe(
      filter(images => images.length > 0),
      take(1)
    ).subscribe(images => {
      this.availableImages = images;
      this.initializeScenarios();
      this.initViewer();
      this.loadScenario(0);
    });
  }

  ngOnDestroy() {
    if (this.viewer) {
      this.viewer.destroy();
    }
    this.subscription.unsubscribe();
  }

  private initializeScenarios() {
    // 根據可用圖片創建場景
    const images = this.availableImages;
    
    this.scenarios = [
      {
        name: '🏥 醫學影像對比',
        description: '比較不同時期的掃描結果',
        layers: images.slice(0, 2) // 取前兩張圖片
      },
      {
        name: '🗺️ 地圖資料疊加',
        description: '衛星圖 + 道路網絡 + 建築輪廓',
        layers: images.slice(0, Math.min(3, images.length)) // 取前三張圖片
      },
      {
        name: '🎨 藝術修復比較',
        description: '修復前後對比',
        layers: images.slice(-2) // 取後兩張圖片
      }
    ];

    // 確保每個場景至少有一張圖片
    this.scenarios = this.scenarios.filter(scenario => scenario.layers.length > 0);
  }

  private initViewer() {
    this.ngZone.runOutsideAngular(() => {
      this.viewer = OpenSeadragon({
        id: "multi-layer-viewer",
        prefixUrl: "assets/openseadragon/images/",
        
        showNavigator: true,
        showRotationControl: true,
        showFullPageControl: true,
        animationTime: 0.3,
        blendTime: 0.1,
        
        // 多層顯示的關鍵設定
        preserveViewport: true,
        sequenceMode: false,  // 重要：設為 false 才能疊加
        
        tileSources: []
      });

      // 監聽圖層載入完成事件
      this.viewer.addHandler('open', () => {
        this.ngZone.run(() => {
          this.statusMessage = 'OpenSeadragon 多層檢視器準備完成！';
          this.updateLayerControls();
        });
      });

      this.viewer.addHandler('open-failed', () => {
        this.ngZone.run(() => {
          this.statusMessage = 'OpenSeadragon 載入失敗！';
        });
      });

      this.viewer.addHandler('tile-loaded', () => {
        this.ngZone.run(() => {
          this.statusMessage = '瓦片載入中...';
        });
      });
    });
  }

  loadScenario(index: number) {
    if (!this.scenarios[index] || !this.viewer) return;

    this.currentScenario = index;
    const scenario = this.scenarios[index];
    
    this.statusMessage = `載入場景: ${scenario.name}`;
    
    // 準備圖層資料源
    const tileSources = scenario.layers.map(layer => {
      if (layer.type === 'dzi') {
        return layer.url;
      } else {
        return {
          type: layer.type,
          url: layer.url
        };
      }
    });

    // 載入多個圖層
    this.viewer.open(tileSources);
    
    // 初始化圖層控制狀態
    this.currentLayers = scenario.layers.map((layer, i) => ({
      name: layer.name,
      opacity: i === 0 ? 100 : 70, // 底層 100%，其他層 70%
      visible: true,
      imageData: layer
    }));
  }

  private updateLayerControls() {
    if (!this.viewer) return;

    // 確保 OpenSeadragon 的圖層狀態與控制介面同步
    for (let i = 0; i < this.currentLayers.length; i++) {
      const item = this.viewer.world.getItemAt(i);
      if (item) {
        item.setOpacity(this.currentLayers[i].opacity / 100);
      }
    }
  }

  setLayerOpacity(layerIndex: number, event: any) {
    if (!this.viewer) return;

    const opacity = parseInt(event.target.value);
    this.currentLayers[layerIndex].opacity = opacity;
    
    const item = this.viewer.world.getItemAt(layerIndex);
    if (item) {
      item.setOpacity(opacity / 100);
    }

    this.statusMessage = `調整 ${this.currentLayers[layerIndex].name} 透明度至 ${opacity}%`;
  }

  toggleLayerVisibility(layerIndex: number) {
    if (!this.viewer) return;

    const layer = this.currentLayers[layerIndex];
    layer.visible = !layer.visible;
    
    const item = this.viewer.world.getItemAt(layerIndex);
    if (item) {
      item.setOpacity(layer.visible ? layer.opacity / 100 : 0);
    }

    this.statusMessage = `${layer.visible ? '顯示' : '隱藏'} ${layer.name}`;
  }

  // 快速預設方法
  presetComparison() {
    this.currentLayers.forEach((layer, i) => {
      layer.opacity = 50;
      layer.visible = true;
      const item = this.viewer?.world.getItemAt(i);
      if (item) item.setOpacity(0.5);
    });
    this.statusMessage = '已套用對比模式 - 所有圖層 50% 透明';
  }

  presetOnionSkin() {
    this.currentLayers.forEach((layer, i) => {
      layer.opacity = i === 0 ? 100 : 30;
      layer.visible = true;
      const item = this.viewer?.world.getItemAt(i);
      if (item) item.setOpacity(layer.opacity / 100);
    });
    this.statusMessage = '已套用洋蔥皮模式 - 底層 100%，其他層 30%';
  }

  presetShowAll() {
    this.currentLayers.forEach((layer, i) => {
      layer.opacity = 70;
      layer.visible = true;
      const item = this.viewer?.world.getItemAt(i);
      if (item) item.setOpacity(0.7);
    });
    this.statusMessage = '已顯示所有圖層 - 透明度 70%';
  }

  presetShowBottom() {
    this.currentLayers.forEach((layer, i) => {
      layer.opacity = i === 0 ? 100 : 0;
      layer.visible = i === 0;
      const item = this.viewer?.world.getItemAt(i);
      if (item) item.setOpacity(i === 0 ? 1 : 0);
    });
    this.statusMessage = '只顯示底層圖片';
  }
}
