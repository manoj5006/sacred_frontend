import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-count-down-time',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './count-down-time.component.html',
  styleUrl: './count-down-time.component.scss'
})
export class CountDownTimeComponent {
  public bodycls = document.getElementsByTagName('body')[0];
  ngOnInit(){
    this.bodycls.classList.add('hmepage');
  }

  ngOnDestroy(){
    this.bodycls.classList.remove('hmepage');
  }
  
}
