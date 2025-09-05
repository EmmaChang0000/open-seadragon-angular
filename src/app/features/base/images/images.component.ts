import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, combineLatest } from 'rxjs';
import { filter } from 'rxjs/operators';
import { OpenSeadragonImagesService } from '../../../service/openseadragon-images.service';
import { IOpenSeadragonImages } from '../../../model/openSeadragon-images';
import { FileSizePipe } from '../../../pipes/file-size.pipe';

@Component({
    selector: 'app-base-images',
    templateUrl: './images.component.html',
    styleUrls: ['./images.component.css'],
    standalone: true,
    imports: [CommonModule, FileSizePipe]
})

export class BaseImagesComponent implements OnInit, OnDestroy {
    private imagesService = inject(OpenSeadragonImagesService);
    private subscription = new Subscription();
    
    images: IOpenSeadragonImages[] = [];
    selectedIndex: number = 0;

    ngOnInit() {
        this.subscription.add(
            combineLatest([
                this.imagesService.images$,
                this.imagesService.selectedIndex$
            ]).pipe(
                filter(([images]) => images.length > 0)
            ).subscribe(([images, selectedIndex]) => {
                this.images = images;
                this.selectedIndex = selectedIndex;
            })
        );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    selectImage(index: number) {
        this.imagesService.selectImage(index);
    }
}