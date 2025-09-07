import { Component } from '@angular/core';

@Component({
    selector: 'app-introduction-operate',
    standalone: true,
    template: `
        <iframe src="https://gamma.app/embed/k8osix8sk1vr5yn?mode=present#card-ot84btxp2vzzbe5" style="width: 100%; height: 100vh;" allow="fullscreen" title="OpenSeadragon 函式庫介紹"></iframe>
    `
})

export class IntroductionOperateComponent {
    constructor() {
        console.log('IntroductionOperateComponent');
    }
}