import { Component } from '@angular/core';
import { NavigationArrowsComponent } from '../../shared/navigation-arrows/navigation-arrows.component';

@Component({
    selector: 'app-introduction-home',
    standalone: true,
    imports: [NavigationArrowsComponent],
    template: `
        <iframe src="https://gamma.app/embed/jzxxz1b0wjne40p?mode=present#card-v6jb1grh7xy8zj0" style="width: 100%; height: 100vh;" allow="fullscreen" title="OpenSeadragon 函式庫介紹"></iframe>
        <app-navigation-arrows 
            rightArrowUrl="/contrast/openseadragon">
        </app-navigation-arrows>
    `
})

export class IntroductionHomeComponent {
    constructor() {
        console.log('IntroductionHomeComponent');
    }
}