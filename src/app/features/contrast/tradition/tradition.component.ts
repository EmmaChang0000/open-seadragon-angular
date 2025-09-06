import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { filter, Subscription, switchMap, take } from 'rxjs';
import { OpenSeadragonImagesService } from '../../../service/openseadragon-images.service';
import { IOpenSeadragonImages } from '../../../model/openSeadragon-images';

@Component({
    selector: 'app-contrast-tradition',
    templateUrl: './tradition.component.html',
    styleUrls: ['./tradition.component.css'],
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule]
})

export class ContrastTraditionComponent implements OnInit, OnDestroy {
    private imagesService = inject(OpenSeadragonImagesService);
    private subscription = new Subscription();
    images: IOpenSeadragonImages[] = [];
    currentImageIndex: number = 0;
    statusMessage: string = '初始化中...';

    isLoading: boolean = false;
    loadTime: number = 0;
    private loadStartTime: number = 0;

    ngOnInit() {
        this.subscription.add(
            this.imagesService.images$.pipe(
                filter(images => images.length > 0),
                take(1),
                switchMap(images => {
                    this.images = images;
                    return this.imagesService.selectedIndex$;
                })
            ).subscribe(currentImageIndex => {
                this.currentImageIndex = currentImageIndex;
                const currentImg = this.images[currentImageIndex];
                
                this.resetLoadingState();
                
                if (currentImg?.type === 'legacy-image-pyramid') {
                    this.statusMessage = `${currentImg.name}: 瓦片格式 - IMG標籤不支援`;
                } else {
                    this.statusMessage = `切換到 ${currentImg.name}`;
                    this.loadStartTime = performance.now();
                    this.isLoading = true;
                }
            })
        );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    private resetLoadingState() {
        this.loadTime = 0;
        this.loadStartTime = 0;
        this.isLoading = false;
    }

    onImageLoadStart() {
        if (this.loadStartTime === 0) {
            this.loadStartTime = performance.now();
        } 
        this.isLoading = true;
        this.statusMessage = '<img>開始載入圖片...';
    }

    onImageLoaded() {
        this.isLoading = false;
        this.loadTime = Math.round(performance.now() - this.loadStartTime);
        this.statusMessage = `<img>圖片載入完成`;
    }

    onImageError() {
        this.statusMessage = '<img>圖片載入失敗';
        this.loadTime = 0;
        this.loadStartTime = 0;
        this.isLoading = false;
    }
}