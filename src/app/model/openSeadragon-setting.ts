export interface IOpenSeadragonSettings {
    // 顯示控制
    showNavigator: boolean; // 縮圖導航器
    showRotationControl: boolean; // 旋轉控制按鈕
    showFullPageControl: boolean; // 全頁模式按鈕
    showZoomControl: boolean; // 縮放控制按鈕
    showHomeControl: boolean; // 回到原點按鈕
    showFlipControl: boolean; // 翻轉控制按鈕
    showSequenceControl: boolean; // 序列控制按鈕（多圖時）

    // 導航器設定
    navigatorPosition: string; // 導航器位置：TOP_LEFT, TOP_RIGHT, BOTTOM_LEFT, BOTTOM_RIGHT, ABSOLUTE
    navigatorSizeRatio: number; // 導航器大小比例
    navigatorMaintainSizeRatio: boolean; // 是否維持導航器大小比例
    navigatorTop?: number; // 導航器頂部位置（ABSOLUTE 時）
    navigatorLeft?: number; // 導航器左側位置（ABSOLUTE 時）
    navigatorHeight?: number; // 導航器高度
    navigatorWidth?: number; // 導航器寬度

    // 控制列設定
    controlsFadeDelay: number; // 控制列淡出延遲（毫秒）
    controlsFadeLength: number; // 控制列淡出動畫時間

    // 其他設定
    animationTime: number; // 動畫時間
    blendTime: number; // 混合時間
    constrainDuringPan: boolean;
    maxZoomPixelRatio: number; // 最大縮放像素比            
    minZoomLevel: number; // 最小縮放等級
    visibilityRatio: number; // 可見區域比例
    zoomPerScroll: number; // 滾輪縮放比例

    // 滑鼠手勢設定
    mouseScrollToZoom: boolean; // 滾輪縮放
    mouseClickToZoom: boolean; // 點擊縮放
    mouseDblClickToZoom: boolean; // 雙擊縮放
    mousePinchToZoom: boolean; // 捏合縮放
    mouseFlickEnabled: boolean; // 快速滑動
    mouseFlickMinSpeed: number; // 最小滑動速度  
    mouseFlickMomentum: number; // 滑動慣性

    // 觸控手勢設定
    touchScrollToZoom: boolean; // 觸控滾動縮放
    touchClickToZoom: boolean; // 觸控點擊縮放
    touchDblClickToZoom: boolean; // 觸控雙擊縮放
    touchPinchToZoom: boolean; // 觸控捏合縮放
    touchFlickEnabled: boolean; // 觸控快速滑動

    // 滑鼠導航
    mouseNavEnabled: boolean; // 滑鼠導航
}

