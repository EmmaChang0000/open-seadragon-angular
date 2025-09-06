import { Component, EventEmitter, inject, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { OpenSeadragonSettingService } from '../../../service/openseadragon-setting.service';
import { IOpenSeadragonSettings } from '../../../model/openSeadragon-setting';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-contrast-tradition',
    templateUrl: './tradition.component.html',
    styleUrls: ['./tradition.component.css'],
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule]
})

export class ContrastTraditionComponent implements OnInit, OnDestroy {
    @Output() toggleSetting = new EventEmitter<void>();
    private subscription = new Subscription();
    private openSeadragonSettingService = inject(OpenSeadragonSettingService);
    private fb = inject(FormBuilder);

    settingsForm!: FormGroup;
    currentSettings!: IOpenSeadragonSettings;
    navigatorPositions = [
        { value: 'TOP_LEFT', label: '左上' },
        { value: 'TOP_RIGHT', label: '右上' },
        { value: 'BOTTOM_LEFT', label: '左下' },
        { value: 'BOTTOM_RIGHT', label: '右下' },
        { value: 'ABSOLUTE', label: '絕對位置' }
    ];

    ngOnInit() {
        this.initializeForm();
        
        this.subscription.add(
            this.openSeadragonSettingService.settings$.subscribe(settings => {
                this.currentSettings = settings;
                this.updateForm(settings);
            })
        );

        // this.subscription.add(
        //     this.settingsForm.valueChanges.subscribe(formValue => {
        //         this.openSeadragonSettingService.updateSettings(formValue);
        //     })
        // );
    }

    private initializeForm() {
        this.settingsForm = this.fb.group({
            showNavigator: [true],
            showRotationControl: [true],
            showFullPageControl: [true],
            showZoomControl: [true],
            showHomeControl: [true],
            showFlipControl: [true],
            showSequenceControl: [true],
            navigatorPosition: ['TOP_RIGHT'],
            navigatorSizeRatio: [0],
            navigatorMaintainSizeRatio: [true],
            navigatorTop: [0],
            navigatorLeft: [0],
            navigatorHeight: [0],
            navigatorWidth: [0],
            controlsFadeDelay: [0],
            controlsFadeLength: [0],
            animationTime: [0],
            blendTime: [0],
            constrainDuringPan: [true],
            maxZoomPixelRatio: [0],
            minZoomLevel: [0],
            visibilityRatio: [0],
            zoomPerScroll: [0],
            mouseScrollToZoom: [true],
            mouseClickToZoom: [true],
            mouseDblClickToZoom: [true],
            mousePinchToZoom: [true],
            mouseFlickEnabled: [true],
            mouseFlickMinSpeed: [0],
            mouseFlickMomentum: [0],
            touchScrollToZoom: [true],
            touchClickToZoom: [true],
            touchDblClickToZoom: [true],
            touchPinchToZoom: [true],
            touchFlickEnabled: [true],
            mouseNavEnabled: [true]
        });
    }

    private updateForm(settings: IOpenSeadragonSettings) {
        this.settingsForm.patchValue(settings, { emitEvent: false });
    }

    onResetToDefaults() {
        this.openSeadragonSettingService.resetToDefaults();
    }

    onSaveSettings() {
        if (this.settingsForm.valid) {
            this.openSeadragonSettingService.setSettings(this.settingsForm.value);
            this.toggleSetting.emit();
        }
    }

    // 檢查是否顯示絕對位置設定
    get showAbsolutePositionSettings(): boolean {
        return this.settingsForm.get('navigatorPosition')?.value === 'ABSOLUTE';
    }

    // 檢查是否顯示導航器相關設定
    get showNavigatorSettings(): boolean {
        return this.settingsForm.get('showNavigator')?.value === true;
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}