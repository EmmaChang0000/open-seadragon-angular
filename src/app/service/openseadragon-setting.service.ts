import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IOpenSeadragonSettings } from '../model/openSeadragon-setting';

@Injectable({
    providedIn: 'root'
})
export class OpenSeadragonSettingService {
    private defaultSettings: IOpenSeadragonSettings = {
        showNavigator: false,
        showRotationControl: false,
        showFullPageControl: false,
        showZoomControl: false,
        showHomeControl: false,
        showFlipControl: false,
        showSequenceControl: true,

        navigatorPosition: 'TOP_RIGHT',
        navigatorSizeRatio: 0.2,
        navigatorMaintainSizeRatio: false,
        navigatorTop: undefined,
        navigatorLeft: undefined,
        navigatorHeight: undefined,
        navigatorWidth: undefined,

        controlsFadeDelay: 2000,
        controlsFadeLength: 1500,

        animationTime: 0.3,
        blendTime: 0.1,
        constrainDuringPan: true,
        maxZoomPixelRatio: 2,
        minZoomLevel: 0.1,
        visibilityRatio: 1,
        zoomPerScroll: 2.0,

        mouseScrollToZoom: true,
        mouseClickToZoom: true,
        mouseDblClickToZoom: true,
        mousePinchToZoom: true,
        mouseFlickEnabled: true,
        mouseFlickMinSpeed: 120,
        mouseFlickMomentum: 0.25,

        touchScrollToZoom: false,
        touchClickToZoom: false,
        touchDblClickToZoom: true,
        touchPinchToZoom: true,
        touchFlickEnabled: true,

        mouseNavEnabled: true
    };

    private settingsSubject = new BehaviorSubject<IOpenSeadragonSettings>(this.defaultSettings);
    
    settings$ = this.settingsSubject.asObservable();

    setSettings(settings: IOpenSeadragonSettings) {
        this.settingsSubject.next(settings);
    }


    updateSettings(partialSettings: Partial<IOpenSeadragonSettings>) {
        const currentSettings = this.settingsSubject.value;
        const newSettings = { ...currentSettings, ...partialSettings };
        this.settingsSubject.next(newSettings);
    }

    resetToDefaults() {
        this.settingsSubject.next({ ...this.defaultSettings });
    }
}   