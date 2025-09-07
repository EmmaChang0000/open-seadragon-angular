// src/app/layout/main-layout.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  template: `
    <div class="app-container" [class.fullscreen]="isFullscreen">
      <button 
        class="fullscreen-toggle-btn"
        (click)="toggleFullscreen()"
        [title]="isFullscreen ? '退出全螢幕' : '進入全螢幕'"
        type="button">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path *ngIf="!isFullscreen" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
          <path *ngIf="isFullscreen" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
        </svg>
      </button>

      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      position: relative;
    }

    .app-container.fullscreen {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 9999;
      background: white;
      overflow: hidden;
    }

    .fullscreen-toggle-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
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
    }

    .fullscreen-toggle-btn:hover {
      background: rgba(0, 0, 0, 0.9);
      transform: scale(1.05);
    }

    .fullscreen-toggle-btn:active {
      transform: scale(0.95);
    }

    .app-container.fullscreen main {
      height: 100vh;
      overflow: auto;
    }
  `]
})
export class MainLayoutComponent implements OnInit, OnDestroy {
  isFullscreen = false;
  private fullscreenChangeListener?: () => void;

  ngOnInit() {
    this.fullscreenChangeListener = () => {
      this.isFullscreen = !!(
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement ||
        (document as any).msFullscreenElement
      );
    };

    document.addEventListener('fullscreenchange', this.fullscreenChangeListener);
    document.addEventListener('webkitfullscreenchange', this.fullscreenChangeListener);
    document.addEventListener('mozfullscreenchange', this.fullscreenChangeListener);
    document.addEventListener('MSFullscreenChange', this.fullscreenChangeListener);

    // 監聽 ESC 鍵
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.isFullscreen) {
        this.exitFullscreen();
      }
    });
  }

  ngOnDestroy() {
    if (this.fullscreenChangeListener) {
      document.removeEventListener('fullscreenchange', this.fullscreenChangeListener);
      document.removeEventListener('webkitfullscreenchange', this.fullscreenChangeListener);
      document.removeEventListener('mozfullscreenchange', this.fullscreenChangeListener);
      document.removeEventListener('MSFullscreenChange', this.fullscreenChangeListener);
    }
  }

  toggleFullscreen() {
    if (this.isFullscreen) {
      this.exitFullscreen();
    } else {
      this.enterFullscreen();
    }
  }

  private enterFullscreen() {
    const element = document.documentElement;
    
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if ((element as any).webkitRequestFullscreen) {
      (element as any).webkitRequestFullscreen();
    } else if ((element as any).mozRequestFullScreen) {
      (element as any).mozRequestFullScreen();
    } else if ((element as any).msRequestFullscreen) {
      (element as any).msRequestFullscreen();
    }
    
    this.isFullscreen = true;
  }

  private exitFullscreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if ((document as any).webkitExitFullscreen) {
      (document as any).webkitExitFullscreen();
    } else if ((document as any).mozCancelFullScreen) {
      (document as any).mozCancelFullScreen();
    } else if ((document as any).msExitFullscreen) {
      (document as any).msExitFullscreen();
    }
    
    this.isFullscreen = false;
  }
}