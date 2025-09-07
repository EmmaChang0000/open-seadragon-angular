import { Component } from '@angular/core';

@Component({
    selector: 'app-introduction-final',
    standalone: true,
    template: `
        <iframe src="https://gamma.app/embed/g7qpdjcg2xo2n9i?mode=present#card-djvpql18m1c9ok1" style="width: 100%; height: 100vh;" allow="fullscreen" title="OpenSeadragon 函式庫介紹"></iframe>
    `
})

export class IntroductionFinalComponent {
    constructor() {
        console.log('IntroductionFinalComponent');
    }
}