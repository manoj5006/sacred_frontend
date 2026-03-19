import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GodPageComponent } from '../../../component/god-page/god-page.component';

@Component({
  selector: 'app-hanuman',
  standalone: true,
  imports: [CommonModule, GodPageComponent],
  templateUrl: './hanuman.component.html',
  styleUrl: './hanuman.component.scss'
})
export class HanumanComponent {
  godDetail = {
    mainbg: 'assets/images/hanuman_god.png',
    gifimg: 'assets/images/hanuman.gif',
    name: 'Hanuman',
    desc: '(God of strength / Loyalty',
    symbol: 'HNM',
    cName: 'Hanuman',
    totSupply: '50,000,000,000'      
  }
}
