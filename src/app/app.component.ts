import { Component, NgModule, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { setTheme } from 'ngx-bootstrap/utils';
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { AudioService } from './services/audio.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgxSpinnerModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'project1';

  constructor(
    private spinner: NgxSpinnerService,
    private audioService: AudioService
  ) {
    setTheme('bs5');
  }


  ngOnInit() {
    this.playMusic('/assets/images/forest-ambience-296528.mp3');
    // this.audioService.play('/assets/images/forest-ambience-296528.mp3');

    // const isPlaying = this.audioService.isCurrentlyPlaying();

    // const isLooping = this.audioService.isLooping();
  }

  playMusic(audioUrl: string) {
    this.audioService.play(audioUrl);
  }

  pauseMusic() {
    this.audioService.pause();
  }

  stopMusic() {
    this.audioService.stop();
  }

  toggleMusicLoop() {
    this.audioService.toggleLoop();
  }

  setMusicVolume(volume: number) {
    this.audioService.setVolume(volume);
  }
}
