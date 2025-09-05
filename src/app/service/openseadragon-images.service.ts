import { Injectable } from '@angular/core';
import { BehaviorSubject, from, forkJoin, of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { IOpenSeadragonImages } from '../model/openSeadragon-images';

@Injectable({
    providedIn: 'root'
})
export class OpenSeadragonImagesService {
    private defaultImages: IOpenSeadragonImages[] = [
        {
            type: 'image',
            url: 'assets/images/sample-image.jpg',
            name: '範例圖1'
        },
        {
            type: 'image',
            url: 'assets/images/sample-image2.jpg',
            name: '範例圖2'
        }
    ];

    private imagesSubject = new BehaviorSubject<IOpenSeadragonImages[]>([]);
    private selectedIndexSubject = new BehaviorSubject<number>(0);

    images$ = this.imagesSubject.asObservable();
    selectedIndex$ = this.selectedIndexSubject.asObservable();

    constructor() {
        this.initializeImages();
    }

    private initializeImages() {
        const imageObservables = this.defaultImages.map(image => 
            this.getImageSize(image.url).pipe(
                map(size => ({ ...image, size }))
            )
        );

        forkJoin(imageObservables).subscribe(imagesWithSize => {
            this.imagesSubject.next(imagesWithSize);
        });
    }

    private getImageSize(url: string) {
        return from(fetch(url)).pipe(
            switchMap(response => from(response.blob())),
            map(blob => blob.size),
            catchError(error => {
                console.warn(`無法獲取圖片大小: ${url}`, error);
                return of(0);
            })
        );
    }

    selectImage(index: number) {
        this.selectedIndexSubject.next(index);
    }
}   