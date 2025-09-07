import { Component } from '@angular/core';

@Component({
    selector: 'app-introduction-home',
    standalone: true,
    template: `
        <iframe src="https://gamma.app/embed/jzxxz1b0wjne40p?mode=present#card-v6jb1grh7xy8zj0" style="width: 100%; height: 100vh;" allow="fullscreen" title="OpenSeadragon 函式庫介紹"></iframe>
    `
})

export class IntroductionHomeComponent {
    constructor() {
        console.log('IntroductionHomeComponent');
    }
}