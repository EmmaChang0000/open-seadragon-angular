import { Component, OnInit, OnDestroy, NgZone, Output, EventEmitter, inject } from '@angular/core';
import OpenSeadragon from 'openseadragon';
import { Subscription, combineLatest } from 'rxjs';
import { filter, take, distinctUntilChanged } from 'rxjs/operators';
import { OpenSeadragonImagesService } from '../../../service/openseadragon-images.service';
import { OpenSeadragonSettingService } from '../../../service/openseadragon-setting.service';
import { IOpenSeadragonImages } from '../../../model/openSeadragon-images';
import { IOpenSeadragonSettings } from '../../../model/openSeadragon-setting';

@Component({
  selector: 'app-operate-openseadragon',
  templateUrl: './openseadragon.component.html',
  styleUrls: ['./openseadragon.component.css'],
  standalone: true
})
export class OperateOpenseadragonComponent implements OnInit, OnDestroy {
  @Output() toggleSetting = new EventEmitter<void>();
  private imagesService = inject(OpenSeadragonImagesService);
  private settingService = inject(OpenSeadragonSettingService);
  private viewer: OpenSeadragon.Viewer | null = null;
  private subscription = new Subscription();
  images: IOpenSeadragonImages[] = [];
  currentImageIndex: number = 0;
  statusMessage: string = '初始化中...';

  constructor(private ngZone: NgZone) { }

  ngOnInit() {
    this.imagesService.images$.pipe(
      filter(images => images.length > 0),
      take(1)
    ).subscribe(images => {
      this.images = images;
      this.setupViewerSubscription();
    })
  }

  private setupViewerSubscription() {
    this.subscription.add(
      combineLatest([
        this.settingService.settings$,
        this.imagesService.selectedIndex$
      ]).pipe(
        distinctUntilChanged(([prevSettings, prevIndex], [currSettings, currIndex]) => {
          return JSON.stringify(prevSettings) === JSON.stringify(currSettings) && prevIndex === currIndex;
        })
      ).subscribe(([settings, selectedIndex]) => {
        this.currentImageIndex = selectedIndex;
        
        if (this.viewer) this.viewer.destroy();
        this.ngZone.runOutsideAngular(() => {
          this.initializeViewer(settings);
        });
        
        if (this.viewer && this.images.length > 0) {
          this.goToImage(selectedIndex);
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
      keyboardEnabled: true,
      contextOptions: {
        willReadFrequently: true
      },
      ...settings as any
    });

    this.viewer.addHandler('open', () => {
      this.ngZone.run(() => {
        this.statusMessage = `OpenSeadragon View Ready! 共 ${this.images.length} 張`;
      });
    });

    this.viewer.addHandler('open-failed', () => {
      this.ngZone.run(() => {
        this.statusMessage = 'OpenSeadragon View Failed!';
      });
    });

    this.viewer.addHandler('page', (event) => {
      this.ngZone.run(() => {
        this.imagesService.selectImage(event.page);
      });
    });

    const tileSources = this.images.map(img => {
      if (img.type === 'dzi') {
        return img.url;
      } else {
        return {
          type: img.type,
          url: img.url
        };
      }
    });
    
    this.viewer.open(tileSources);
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