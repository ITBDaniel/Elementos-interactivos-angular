import { Component } from '@angular/core';
import { GalleryComponent } from '../gallery-component/gallery-component';
import { AudioPlayerComponent } from '../audio-player-component/audio-player-component';
import { VideoPlayerComponent } from '../video-player-component/video-player-component';

@Component({
  imports: [GalleryComponent, AudioPlayerComponent, VideoPlayerComponent],
  selector: 'app-equipos',
  styleUrl: './equipos.css',
  templateUrl: './equipos.html',
})
export class Equipos {}
