import { Component } from '@angular/core';

@Component({
    selector: 'app-base-zoom',
    standalone: true,
    templateUrl: './zoom.component.html',
    styleUrls: ['./zoom.component.css']
})

export class BaseZoomComponent {
    constructor() {
        console.log('BaseZoomComponent');
    }
}