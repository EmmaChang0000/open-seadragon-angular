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
    useIndex: number = 0;
    statusMessage: string = '初始化中...';

    private loadStartTime: number = 0;
    isLoading: boolean = false;
    loadTime: number = 0;
    showImage: boolean = true;
    previousImageIndex: number = 0;

    ngOnInit() {
        this.imagesService.images$.pipe(
            filter(images => images.length > 0),
            take(1)
        ).subscribe(images => {
            this.images = images;
            this.setupImageSubscription();
        })
    }

    private setupImageSubscription() {
        this.subscription.add(
            this.imagesService.selectedIndex$.subscribe(currentImageIndex => {
                this.resetLoadingState();
                let useIndex = currentImageIndex;
                if (this.images[currentImageIndex].type !== 'image') {
                    useIndex = currentImageIndex - 1;
                    this.reloadSameImage(useIndex);
                } else if (this.previousImageIndex && this.previousImageIndex === currentImageIndex) {
                    this.reloadSameImage(useIndex);
                } else {
                    this.onImageLoadStart(useIndex);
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

    private reloadSameImage(useIndex: number) {
        this.showImage = false;
        setTimeout(() => {
            this.showImage = true;
            this.onImageLoadStart(useIndex);
        }, 0);
    }

    private onImageLoadStart(useIndex: number) {
        this.isLoading = true;
        this.loadTime = 0;
        this.loadStartTime = performance.now();
        this.statusMessage = '<img>開始載入圖片...';
        this.useIndex = useIndex;
        this.previousImageIndex = this.useIndex;
        this.statusMessage = `切換到 ${this.images[this.useIndex].name}`;
    }

    onImageLoaded() {
        console.log('onImageLoaded');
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