import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../../layout/footer/footer.component';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule, RouterModule, FooterComponent],
  templateUrl: './terms.component.html',
  styleUrl: './terms.component.scss'
})
export class TermsComponent {
  currentDate = new Date();
}

// private startCountdown() {
//   const targetDate = new Date('2025-05-15T00:00:00');
  
//   this.countdownInterval = setInterval(() => {
//     const now = new Date();
//     const difference = targetDate.getTime() - now.getTime();

//     if (difference <= 0) {
//       clearInterval(this.countdownInterval);
//       this.days = 0;
//       this.hours = 0;
//       this.minutes = 0;
//       this.seconds = 0;
//       return;
//     }

//     this.days = Math.floor(difference / (1000 * 60 * 60 * 24));
//     this.hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//     this.minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
//     this.seconds = Math.floor((difference % (1000 * 60)) / 1000);
//   }, 1000);
// }
