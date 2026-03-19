import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GodPageComponent } from '../../../component/god-page/god-page.component';

@Component({
  selector: 'app-ganesha',
  standalone: true,
  imports: [CommonModule,GodPageComponent],
  templateUrl: './ganesha.component.html',
  styleUrl: './ganesha.component.scss'
})
export class GaneshaComponent {
    godDetail = {
      mainbg: 'assets/images/ganesha_god.png',
      gifimg: 'assets/images/ganesh.gif',
      name: 'Ganesha',
      desc: '(God of Obstacles Removal)',
      symbol: 'GNH',
      cName: 'Lakshmi Token',
      totSupply: '50,000,000,000'      
    }
}
