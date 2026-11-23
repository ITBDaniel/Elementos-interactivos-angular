import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-video-player-component',
  styleUrl: './video-player-component.css',
  templateUrl: './video-player-component.html',
})

export class VideoPlayerComponent implements AfterViewInit, OnDestroy {
  // Només assignem les fonts quan el vídeo entra a la zona visible.
  @ViewChild('ninjaVideo') videoRef!: ElementRef<HTMLVideoElement>;
  videoVisible = false;
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (!('IntersectionObserver' in window)) {
      this.activateVideo(); // Alternativa per a navegadors antics
      return;
    }
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.activateVideo();
        this.observer?.disconnect();
      }
    }, { rootMargin: '100px' });
    this.observer.observe(this.videoRef.nativeElement);
  }

  private activateVideo(): void {
    this.videoVisible = true;
    const video = this.videoRef.nativeElement;
    // Assignació imperativa de fonts perquè el navegador les detecti immediatament.
    const mp4 = video.querySelector<HTMLSourceElement>('[data-format="mp4"]');
    const webm = video.querySelector<HTMLSourceElement>('[data-format="webm"]');
    if (mp4) mp4.src = '/video/videoplayback.mp4';
    if (webm) webm.src = '/video/videoplayback.webm';

    for (const track of Array.from(video.textTracks)) {
      track.mode = track.language === 'es' ? 'showing' : 'disabled';
    }

    video.load();
  }

  ngOnDestroy(): void { this.observer?.disconnect(); }
}
