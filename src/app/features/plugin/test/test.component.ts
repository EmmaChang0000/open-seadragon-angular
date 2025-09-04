import { Component } from '@angular/core';

@Component({
    selector: 'app-plugin-test',
    standalone: true,
    templateUrl: './test.component.html',
    styleUrls: ['./test.component.scss']
})

export class PluginTestComponent {
    constructor() {
        console.log('TestComponent');
    }
}