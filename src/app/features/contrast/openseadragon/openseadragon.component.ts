import { Component, OnInit, OnDestroy, NgZone, inject } from '@angular/core';
import OpenSeadragon from 'openseadragon';
import { Subscription, combineLatest } from 'rxjs';
import { filter, take, switchMap, distinctUntilChanged } from 'rxjs/operators';
import { OpenSeadragonImagesService } from '../../../service/openseadragon-images.service';
import { OpenSeadragonSettingService } from '../../../service/openseadragon-setting.service';
import { IOpenSeadragonImages } from '../../../model/openSeadragon-images';
import { IOpenSeadragonSettings } from '../../../model/openSeadragon-setting';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contrast-openseadragon',
  templateUrl: './openseadragon.component.html',
  styleUrls: ['./openseadragon.component.css'],
  imports: [CommonModule],
  standalone: true
})
export class ContrastOpenseadragonComponent implements OnInit, OnDestroy {
  private imagesService = inject(OpenSeadragonImagesService);
  private settingService = inject(OpenSeadragonSettingService);
  private viewer: OpenSeadragon.Viewer | null = null;
  private subscription = new Subscription();
  images: IOpenSeadragonImages[] = [];
  currentImageIndex: number = 0;
  statusMessage: string = '初始化中...';

  loadTime: number = 0; // 載入時間
  private loadStartTime: number = 0; // 載入開始時間
  private isLoading: boolean = false; // 是否正在載入
  private tilesLoaded: number = 0; // 載入的瓦片數
  private loadingTimeout: any = null; // 載入超時時間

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
      sequenceMode: false,
      showReferenceStrip: false,
      drawer: 'canvas',
      contextOptions: {
        willReadFrequently: true
      },
      ...settings as any
    });

    this.viewer.addHandler('open', () => {
      this.ngZone.run(() => {
        this.statusMessage = `OpenSeadragon View Ready!`;
      });
    });

    this.viewer.addHandler('open-failed', () => {
      this.ngZone.run(() => {
        this.statusMessage = 'OpenSeadragon View Failed!';
      });
    });

    this.viewer.addHandler('tile-loaded', () => {
      this.tilesLoaded++;
      this.ngZone.run(() => {
        if (this.isLoading && this.loadStartTime > 0) {
          const currentTime = Math.round(performance.now() - this.loadStartTime);
          this.statusMessage = `載入中... 瓦片 ${this.tilesLoaded} (${currentTime}ms)`;
          
          // 防抖動機制：每次有新瓦片載入時，重置計時器
          if (this.loadingTimeout) {
            clearTimeout(this.loadingTimeout);
            this.loadingTimeout = null;
          }
          
          // 設置 500ms 倒數計時，如果這段時間內沒有新瓦片載入，就認為載入完成
          this.loadingTimeout = setTimeout(() => {
            if (this.isLoading) {
              this.completeLoading();
            }
          }, 500);
        }
      });
    });

    this.viewer.addHandler('page', () => {
      this.ngZone.run(() => {
        this.statusMessage = `切換到 ${this.images[this.currentImageIndex].name}`;
      });
    });

    this.viewer.addHandler('tile-load-failed', () => {
      this.ngZone.run(() => {
        this.statusMessage = 'OpenSeadragon 瓦片載入失敗';
        this.completeLoading();
      });
    });

    this.viewer.addHandler('close', () => {
      this.ngZone.run(() => {
        this.statusMessage = `OpenSeadragon View Closed!`;
      });
    });
  }

  private resetLoadingState() {
    this.loadTime = 0;
    this.loadStartTime = 0;
    this.isLoading = false;
    this.tilesLoaded = 0;
    
    if (this.loadingTimeout) {
      clearTimeout(this.loadingTimeout);
      this.loadingTimeout = null;
    }
  }

  private completeLoading() {
    if (this.isLoading && this.loadStartTime > 0) {
      this.loadTime = Math.round(performance.now() - this.loadStartTime);
      this.statusMessage = `OpenSeadragon 載入完成 (${this.tilesLoaded} 個瓦片)`;
      this.isLoading = false;
      
      if (this.loadingTimeout) {
        clearTimeout(this.loadingTimeout);
        this.loadingTimeout = null;
      }
    }
  }

  goToImage(pageIndex: number) {
    if (this.viewer && pageIndex >= 0 && pageIndex < this.images.length) {
      this.resetLoadingState();
      this.statusMessage = '準備載入...';
      this.viewer.close();
      
      setTimeout(() => {
        this.isLoading = true;
        this.loadStartTime = performance.now();
        this.tilesLoaded = 0;

        if (this.images[pageIndex].type === 'image') {
          this.viewer?.open({
            type: this.images[pageIndex].type,
            url: this.images[pageIndex].url
          });
        }

        if (this.images[pageIndex].type === 'dzi') {
          this.viewer?.open(this.images[pageIndex].url);
        }
        
      }, 200);
    }
  }
}