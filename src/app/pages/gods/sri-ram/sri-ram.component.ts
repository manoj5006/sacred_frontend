import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GodPageComponent } from '../../../component/god-page/god-page.component';

@Component({
  selector: 'app-sri-ram',
  standalone: true,
  imports: [CommonModule, GodPageComponent],
  templateUrl: './sri-ram.component.html',
  styleUrl: './sri-ram.component.scss'
})
export class SriRamComponent {
  godDetail = {
    mainbg: 'assets/images/ram_god.png',
    gifimg: 'assets/images/sriiram.gif',
    name: 'Sri Ram',
    desc: '(God of Obstacles Removal)',
    symbol: 'RAM',
    cName: 'Sri Ram',
    totSupply: '50,000,000,000'      
  }
}
