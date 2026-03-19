import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GodPageComponent } from '../../../component/god-page/god-page.component';

@Component({
  selector: 'app-krishnan',
  standalone: true,
  imports: [CommonModule, GodPageComponent],
  templateUrl: './krishnan.component.html',
  styleUrl: './krishnan.component.scss'
})
export class KrishnanComponent {
  godDetail = {
    mainbg: 'assets/images/krishnan_god.png',
    gifimg: 'assets/images/Radhakrishnan.gif',
    name: 'Radha Krishnan',
    desc: '(Selfless pure Love / Wisdom)',
    symbol: 'RKS',
    cName: 'Radha Krishnan',
    totSupply: '50,000,000,000'      
  }
}
