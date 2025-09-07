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

    private loadStartTime: number = 0;
    isLoading: boolean = false;
    loadTime: number = 0;
    showImage: boolean = true;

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
                this.resetLoadingState();
                let index = currentImageIndex;
                if (this.images[currentImageIndex].type !== 'image') {
                    index = currentImageIndex-1;
                    this.reloadSameImage();
                } 
                
                this.currentImageIndex = index;
                this.statusMessage = `切換到 ${this.images[this.currentImageIndex].name}`;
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

    private reloadSameImage() {
        this.showImage = false;
        this.resetLoadingState();
        setTimeout(() => {
            this.showImage = true;
        }, 0);
    }

    onImageLoadStart() {
        this.isLoading = true;
        this.loadStartTime = performance.now();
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