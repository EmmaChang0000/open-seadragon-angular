import { Component, OnInit, OnDestroy, NgZone, Output, EventEmitter, inject } from '@angular/core';
import OpenSeadragon from 'openseadragon';
import { Subscription } from 'rxjs';
import { filter, take, switchMap } from 'rxjs/operators';
import { OpenSeadragonImagesService } from '../../../service/openseadragon-images.service';
import { OpenSeadragonSettingService } from '../../../service/openseadragon-setting.service';
import { IOpenSeadragonImages } from '../../../model/openSeadragon-images';
import { IOpenSeadragonSettings } from '../../../model/openSeadragon-setting';

@Component({
  selector: 'app-contrast-openseadragon',
  templateUrl: './openseadragon.component.html',
  styleUrls: ['./openseadragon.component.css'],
  standalone: true
})
export class ContrastOpenseadragonComponent implements OnInit, OnDestroy {
  @Output() toggleSetting = new EventEmitter<void>();
  private imagesService = inject(OpenSeadragonImagesService);
  private settingService = inject(OpenSeadragonSettingService);
  private viewer: OpenSeadragon.Viewer | null = null;
  private subscription = new Subscription();
  statusMessage: string = '初始化中...';
  images: IOpenSeadragonImages[] = [];
  currentImageIndex: number = 0;

  constructor(private ngZone: NgZone) { }

  ngOnInit() {
    this.subscription.add(
      this.imagesService.images$.pipe(
        filter(images => images.length > 0),
        take(1),
        switchMap(images => {
          this.images = images;
          return this.settingService.settings$;
        })
      ).subscribe(settings => {
        if (this.viewer) this.viewer.destroy();
        this.ngZone.runOutsideAngular(() => {
          this.initializeViewer(settings);
        });
      })
    );

    this.subscription.add(
      this.imagesService.selectedIndex$.subscribe(index => {
        this.currentImageIndex = index;
        if (this.viewer && this.images.length > 0) {
          this.goToImage(index);
        }
      })
    );
  }

  ngOnDestroy() {
    if (this.viewer) this.viewer.destroy();
    this.subscription.unsubscribe();
  }

  private initializeViewer(settings: IOpenSeadragonSettings) {
    this.viewer = OpenSeadragon({
      id: "openseadragon-container",
      prefixUrl: "assets/openseadragon/images/",
      tileSources: [],
      sequenceMode: true,
      showReferenceStrip: false,
      drawer: 'canvas',
      contextOptions: {
        willReadFrequently: true
      },
      ...settings as any
    });

    this.viewer.addHandler('open', () => {
      this.ngZone.run(() => {
        this.statusMessage = `圖片已載入，共 ${this.images.length} 張`;
      });
    });

    this.viewer.open(this.images.map(img => ({
      type: img.type,
      url: img.url
    })));
  }

  onToggleSetting() {
    this.toggleSetting.emit();
  }

  // Events
  closeImage() {
    if (this.viewer) {
      this.viewer.close();
    }
  }

  toggleFullPage() {
    if (this.viewer) {
      this.viewer.setFullPage(!this.viewer.isFullPage());
    }
  }

  zoomIn() {
    if (this.viewer) {
      this.viewer.viewport.zoomBy(1.2);
    }
  }

  zoomOut() {
    if (this.viewer) {
      this.viewer.viewport.zoomBy(0.8);
    }
  }

  goHome() {
    if (this.viewer) {
      this.viewer.viewport.goHome();
    }
  }

  // 序列控制方法
  goToNextImage() {
    if (this.viewer && this.currentImageIndex < this.images.length - 1) {
      const nextIndex = this.currentImageIndex + 1;
      this.imagesService.selectImage(nextIndex);
    }
  }

  goToPreviousImage() {
    if (this.viewer && this.currentImageIndex > 0) {
      const prevIndex = this.currentImageIndex - 1;
      this.imagesService.selectImage(prevIndex);
    }
  }

  goToIndexImage(pageIndex: number) {
    this.imagesService.selectImage(pageIndex);
  }

  goToImage(pageIndex: number) {
    if (this.viewer && pageIndex >= 0 && pageIndex < this.images.length) {
      this.viewer.goToPage(pageIndex);
    }
  }
}