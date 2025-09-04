import { Component } from '@angular/core';

@Component({
    selector: 'app-layout-footer',
    standalone: true,
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.css']
})

export class LayoutFooterComponent {
    constructor() {
        console.log('LayoutFooterComponent');
    }
}