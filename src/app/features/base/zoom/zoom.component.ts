import { Component, OnInit, OnDestroy, AfterViewInit, NgZone } from '@angular/core';
import OpenSeadragon from 'openseadragon';

@Component({
  selector: 'app-base-zoom',
  templateUrl: './zoom.component.html',
  styleUrls: ['./zoom.component.css'],
  standalone: true
})
export class BaseZoomComponent implements OnInit, AfterViewInit, OnDestroy {
  private viewer: any;
  public statusMessage: string = '初始化中...';
  public currentImageIndex: number = 0;
  public totalImages: number = 0;
  private mmtileSources: any[] = [
    {
      type: 'image',
      url: 'assets/images/sample-image.jpg'
    },
    {
      type: 'image',
      url: 'assets/images/sample-image2.jpg'
    }
  ];

  constructor(private ngZone: NgZone) {}

  ngOnInit() {
    // 在 NgZone 外部初始化以避免性能問題
    this.ngZone.runOutsideAngular(() => {
      this.initializeViewer();
    });
  }

  ngAfterViewInit() {
    // 視圖初始化後的操作
  }

  ngOnDestroy() {
    if (this.viewer) {
      this.viewer.destroy();
    }
  }

  private initializeViewer() {
    this.viewer = OpenSeadragon({
      id: "openseadragon-container",
      prefixUrl: "assets/openseadragon/images/",
      tileSources: [],
      
      // === 介面控制選項 ===
      // 基本控制按鈕
      showNavigator: false,           // 縮圖導航器
      showRotationControl: false,      // 旋轉控制按鈕
      showFullPageControl: false,      // 全頁模式按鈕
      showZoomControl: false,          // 縮放控制按鈕
      showHomeControl: false,          // 回到原點按鈕
      showFlipControl: false,         // 翻轉控制按鈕
      showSequenceControl: true,      // 序列控制按鈕（多圖時）
      
      // 導航器設定（當 showNavigator: true 時）
      navigatorPosition: 'TOP_RIGHT', // 導航器位置：TOP_LEFT, TOP_RIGHT, BOTTOM_LEFT, BOTTOM_RIGHT, ABSOLUTE
      navigatorSizeRatio: 0.2,        // 導航器大小比例
      navigatorMaintainSizeRatio: false, // 是否維持導航器大小比例
      navigatorTop: undefined,             // 自訂導航器頂部位置（ABSOLUTE 時）
      navigatorLeft: undefined,            // 自訂導航器左側位置（ABSOLUTE 時）
      navigatorHeight: undefined,          // 自訂導航器高度
      navigatorWidth: undefined,           // 自訂導航器寬度

      controlsFadeDelay: 2000,      // 控制列淡出延遲（毫秒）
      controlsFadeLength: 1500,     // 控制列淡出動畫時間
      
      // 其他設定
      animationTime: 0.3,
      blendTime: 0.1,
      constrainDuringPan: true,
      maxZoomPixelRatio: 2,
      minZoomLevel: 0.1,
      visibilityRatio: 1,
      zoomPerScroll: 2.0,

      // 手勢控制：
      gestureSettingsMouse: {
        scrollToZoom: true,         // 滾輪縮放
        clickToZoom: true,          // 點擊縮放
        dblClickToZoom: true,       // 雙擊縮放
        pinchToZoom: true,          // 捏合縮放
        flickEnabled: true,         // 快速滑動
        flickMinSpeed: 120,         // 最小滑動速度
        flickMomentum: 0.25         // 滑動慣性
      },

      // 觸控設定：
      gestureSettingsTouch: {
        scrollToZoom: false,        // 觸控滾動縮放
        clickToZoom: false,         // 觸控點擊縮放
        dblClickToZoom: true,       // 觸控雙擊縮放
        pinchToZoom: true,          // 觸控捏合縮放
        flickEnabled: true,         // 觸控快速滑動
      },

      mouseNavEnabled: true,        // 滑鼠導航
    });

    // 事件監聽
    this.viewer.addHandler('open', () => {
        this.totalImages = this.viewer.tileSources ? this.viewer.tileSources.length : 0;
        this.currentImageIndex = this.viewer.currentPage();
        this.statusMessage = 'Image opened, total:' + this.viewer.world.getItemCount();
        console.log(3333,this.viewer.world.getItemCount());
    });

    // 頁面切換事件監聽
    this.viewer.addHandler('page', (event: any) => {
        this.currentImageIndex = event.page;
        this.statusMessage = 'Page changed to:' + this.currentImageIndex;
    });
  }

  // 動態操作方法
  openImage() {
    if (this.viewer) {
      // 載入多張圖片用於序列控制
      this.viewer.open(this.mmtileSources);
      console.log(2222);
    }
  }

  // 載入單張圖片
  openSingleImage() {
    if (this.viewer) {
      this.viewer.open({
        type: 'image',
        url: 'assets/images/sample-image.jpg'
      });
      console.log(1111);
    }
  }

  closeImage() {
    if (this.viewer) {
      this.viewer.close();
      
      this.totalImages = 0;
      this.currentImageIndex = 0;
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
    if (this.viewer && this.currentImageIndex < this.totalImages - 1) {
      this.viewer.goToPage(this.currentImageIndex + 1);
    }
  }

  goToPreviousImage() {
    if (this.viewer && this.currentImageIndex > 0) {
      this.viewer.goToPage(this.currentImageIndex - 1);
    }
  }

  goToImage(pageIndex: number) {
    if (this.viewer && pageIndex >= 0 && pageIndex < this.totalImages) {
      this.viewer.goToPage(pageIndex);
    }
  }

  getCurrentImageIndex(): number {
    return this.currentImageIndex;
  }

  getTotalImages(): number {
    return this.totalImages;
  }
}