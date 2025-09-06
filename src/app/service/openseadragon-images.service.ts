import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IOpenSeadragonImages } from '../model/openSeadragon-images';

@Injectable({
    providedIn: 'root'
})
export class OpenSeadragonImagesService {
    private defaultImages: IOpenSeadragonImages[] = [
        {
            type: 'image',
            url: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Pizigani_1367_Chart_10MB.jpg',
            name: '14世紀海圖',
            description: '2MB'
        },
        {
            type: 'image',
            url: 'assets/images/M101.jpg',
            name: '風車星系 M101',
            description: '65MB'
        },
        {
            type: 'dzi',
            url: 'assets/dzi/M101.dzi',
            name: '風車星系 M101 (DZI瓦片)',
            description: '65MB - 瓦片載入，快速縮放'
        }
    ];

    private imagesSubject = new BehaviorSubject<IOpenSeadragonImages[]>(this.defaultImages);
    private selectedIndexSubject = new BehaviorSubject<number>(0);

    images$ = this.imagesSubject.asObservable();
    selectedIndex$ = this.selectedIndexSubject.asObservable();

    constructor() {}


    selectImage(index: number) {
        this.selectedIndexSubject.next(index);
    }
}   