import { Component } from '@angular/core';

@Component({
    selector: 'app-introduction-home',
    standalone: true,
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})

export class IntroductionHomeComponent {
    constructor() {
        console.log('IntroductionHomeComponent');
    }
}