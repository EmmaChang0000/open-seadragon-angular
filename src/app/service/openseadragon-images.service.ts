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
            name: '14世紀海圖 (連結)',
            description: '2MB'
        },
        {
            type: 'image',
            url: 'assets/images/art.jpg',
            name: '藝術圖 (本地)',
            description: '10.87MB'
        },
        {
            type: 'image',
            url: 'assets/images/galaxy.jpg',
            name: '風車星系 (本地)',
            description: '65MB'
        },
        {
            type: 'dzi',
            url: 'assets/dzi/galaxy.dzi',
            name: '風車星系 (DZI瓦片)',
            description: '65MB'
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