import { Component, OnInit, OnDestroy, NgZone, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import OpenSeadragon from 'openseadragon';
import { OpenSeadragonImagesService } from '../../../service/openseadragon-images.service';
import { OpenSeadragonSettingService } from '../../../service/openseadragon-setting.service';
import { IOpenSeadragonImages } from '../../../model/openSeadragon-images';
import { Subscription } from 'rxjs';
import { filter, take } from 'rxjs/operators';
import { IOpenSeadragonSettings } from '../../../model/openSeadragon-setting';

interface LayerControl {
  name: string;
  opacity: number;
  visible: boolean;
  imageData: IOpenSeadragonImages;
}

@Component({
  selector: 'app-multi-layer-openseadragon',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './openseadragon.component.html',
  styleUrls: ['./openseadragon.component.css']
})
export class MultiLayerOpenseadragonComponent implements OnInit, OnDestroy {
  @Output() toggleSetting = new EventEmitter<void>();
  private imagesService = inject(OpenSeadragonImagesService);
  private settingService = inject(OpenSeadragonSettingService);
  private viewer: OpenSeadragon.Viewer | null = null;
  private subscription = new Subscription();
  images: IOpenSeadragonImages[] = [];
  statusMessage: string = '初始化中...';
  currentLayers: LayerControl[] = [];

  constructor(private ngZone: NgZone) { }

  ngOnInit() {
    this.imagesService.images$.pipe(
      filter(images => images.length > 0),
      take(1)
    ).subscribe(images => {
      this.images = images;
      this.setupViewerSubscription();
    });
  }

  private setupViewerSubscription() {
    this.subscription.add(
      this.settingService.settings$.subscribe((settings) => {
        if (this.viewer) this.viewer.destroy();
        this.ngZone.runOutsideAngular(() => {
          this.initializeViewer(settings);
        });
      })
    );
  }

  ngOnDestroy() {
    if (this.viewer) this.viewer.destroy();
    this.subscription.unsubscribe();
  }

  private initializeViewer(settings: IOpenSeadragonSettings) {
    this.ngZone.runOutsideAngular(() => {
      this.viewer = OpenSeadragon({
        id: "multi-layer-viewer",
        prefixUrl: "assets/openseadragon/images/",
        tileSources: [],
        // 多層顯示的關鍵設定
        preserveViewport: true,
        sequenceMode: false,  // 重要：設為 false 才能疊加
        ...settings as any
      });

      this.viewer.addHandler('open', () => {
        this.ngZone.run(() => {
          this.statusMessage = 'OpenSeadragon View Ready!';
          this.updateLayerControls();
        });
      });

      this.viewer.addHandler('open-failed', () => {
        this.ngZone.run(() => {
          this.statusMessage = 'OpenSeadragon View Failed!';
        });
      });

      this.loadScenario();
    });
  }

  loadScenario() {
    if (!this.viewer) return;
    const layers = this.images.slice(0, 2);
    const tileSources = layers.map(layer => {
      if (layer.type === 'dzi') {
        return layer.url;
      } else {
        return {
          type: layer.type,
          url: layer.url
        };
      }
    });

    this.currentLayers = layers.map((layer, i) => ({
      name: layer.name,
      opacity: i === 0 ? 100 : 70,
      visible: true,
      imageData: layer
    }));

    this.viewer.open(tileSources);
  }

  private updateLayerControls() {
    if (!this.viewer) return;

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
  }

  onToggleSetting() {
    this.toggleSetting.emit();
  }
}
