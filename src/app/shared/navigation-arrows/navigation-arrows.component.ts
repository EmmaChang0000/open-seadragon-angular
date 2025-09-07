import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navigation-arrows',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="navigation-arrows-container">
      <!-- 左箭頭按鈕 -->
      <button 
        *ngIf="leftArrowUrl"
        class="navigation-arrow-btn left-arrow"
        (click)="navigateToLeft()"
        title="上一頁"
        type="button">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
        </svg>
      </button>

      <!-- 右箭頭按鈕 -->
      <button 
        *ngIf="rightArrowUrl"
        class="navigation-arrow-btn right-arrow"
        (click)="navigateToRight()"
        title="下一頁"
        type="button">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
        </svg>
      </button>
    </div>
  `,
  styles: [`
    .navigation-arrows-container {
      position: fixed;
      top: 20px;
      right: 68px;
      z-index: 10000;
      display: flex;
      gap: 8px;
      pointer-events: none;
    }

    .navigation-arrow-btn {
      background: rgba(0, 0, 0, 0.7);
      color: white;
      border: none;
      border-radius: 6px;
      padding: 10px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: all;
      width: 40px;
      height: 40px;
    }

    .navigation-arrow-btn:hover {
      background: rgba(0, 0, 0, 0.9);
      transform: scale(1.05);
    }

    .navigation-arrow-btn:active {
      transform: scale(0.95);
    }

    .left-arrow {
      order: 1;
    }

    .right-arrow {
      order: 2;
    }
  `]
})
export class NavigationArrowsComponent {
  @Input() leftArrowUrl?: string;
  @Input() rightArrowUrl?: string;

  constructor(private router: Router) {}

  navigateToLeft() {
    if (this.leftArrowUrl) {
      this.router.navigate([this.leftArrowUrl]);
    }
  }

  navigateToRight() {
    if (this.rightArrowUrl) {
      this.router.navigate([this.rightArrowUrl]);
    }
  }
}
