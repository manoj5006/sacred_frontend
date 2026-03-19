import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = true;

  constructor() {
    this.audio = new Audio();
    this.audio.loop = true; // This enables repeat functionality
  }

  play(audioUrl: string) {
    if (this.audio) {
      if (this.audio.src !== audioUrl) {
        this.audio.src = audioUrl;
      }
      this.audio.play();
      this.isPlaying = true;
    }
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
    }
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.isPlaying = false;
    }
  }

  setVolume(volume: number) {
    if (this.audio) {
      this.audio.volume = Math.max(0, Math.min(1, volume));
    }
  }

  toggleLoop() {
    if (this.audio) {
      this.audio.loop = !this.audio.loop;
    }
  }

  isLooping(): boolean {
    return this.audio ? this.audio.loop : false;
  }

  isCurrentlyPlaying(): boolean {
    return this.isPlaying;
  }
} 