import { Component } from '@angular/core';

@Component({
    selector: 'app-introduction-home',
    standalone: true,
    template: `
        <iframe src="https://gamma.app/embed/j53bx14syymzqyo?mode=present#card-mtrq9txumzl3n6m" style="width: 100vh; height: 100vh;" allow="fullscreen" title="OpenSeadragon 函式庫介紹"></iframe>
    `
})

export class IntroductionHomeComponent {
    constructor() {
        console.log('IntroductionHomeComponent');
    }
}