import { Component } from '@angular/core';
import { NavigationArrowsComponent } from '../../shared/navigation-arrows/navigation-arrows.component';

@Component({
    selector: 'app-introduction-final',
    standalone: true,
    imports: [NavigationArrowsComponent],
    template: `
        <iframe src="https://gamma.app/embed/g7qpdjcg2xo2n9i?mode=present#card-djvpql18m1c9ok1" style="width: 100%; height: 100vh;" allow="fullscreen" title="OpenSeadragon 函式庫介紹"></iframe>
        <app-navigation-arrows 
            leftArrowUrl="/multi-layer/openseadragon">
        </app-navigation-arrows>
    `
})

export class IntroductionFinalComponent {
    constructor() {
        console.log('IntroductionFinalComponent');
    }
}