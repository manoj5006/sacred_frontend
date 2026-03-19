import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GodPageComponent } from '../../../component/god-page/god-page.component';

@Component({
  selector: 'app-nandhi',
  standalone: true,
  imports: [CommonModule, GodPageComponent],
  templateUrl: './nandhi.component.html',
  styleUrl: './nandhi.component.scss'
})
export class NandhiComponent {
  godDetail = {
    mainbg: 'assets/images/nandhi_god.png',
    gifimg: 'assets/images/Nandhi.gif',
    name: 'Nandhi',
    desc: '(God of Loyalty)',
    symbol: 'NDI',
    cName: 'Nandhi',
    totSupply: '50,000,000,000'      
  }
}
