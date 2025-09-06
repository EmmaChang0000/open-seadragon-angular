import { Component, OnInit, OnDestroy, NgZone, inject } from '@angular/core';
import OpenSeadragon from 'openseadragon';
import { Subscription } from 'rxjs';
import { filter, take, switchMap } from 'rxjs/operators';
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

  loadTime: number = 0;
  private loadStartTime: number = 0;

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

        this.subscription.add(
          this.imagesService.selectedIndex$.subscribe(index => {
            this.currentImageIndex = index;
            if (this.viewer && this.images.length > 0) {
              this.loadTime = 0;
              this.loadStartTime = 0;
              this.goToImage(index);
            }
          })
        );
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
        this.loadStartTime = performance.now();
        this.statusMessage = `OpenSeadragon View Ready!`;
      });
    });

    this.viewer.addHandler('open-failed', () => {
      this.ngZone.run(() => {
        this.statusMessage = 'OpenSeadragon View Failed!';
      });
    });

    this.viewer.addHandler('tile-loaded', () => {
      this.ngZone.run(() => {
        this.loadTime = Math.round(performance.now() - this.loadStartTime);
        this.statusMessage = `OpenSeadragon 載入完成`;
      });
    });

    this.viewer.addHandler('page', () => {
      this.ngZone.run(() => {
        this.statusMessage = `切換到 ${this.images[this.currentImageIndex].name}`;
      });
    });

    this.viewer.addHandler('tile-load-failed', () => {
      this.ngZone.run(() => {
        this.statusMessage = 'OpenSeadragon 載入失敗';
      });
    });

    this.viewer.addHandler('close', () => {
      this.ngZone.run(() => {
        this.statusMessage = `OpenSeadragon View Closed!`;
      });
    });
  }

  goToImage(pageIndex: number) {
    if (this.viewer && pageIndex >= 0 && pageIndex < this.images.length) {
      this.viewer.close();

      setTimeout(() => {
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