import { Component } from '@angular/core';
import { GodPageComponent } from '../../../component/god-page/god-page.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kubera',
  standalone: true,
  imports: [CommonModule, GodPageComponent],
  templateUrl: './kubera.component.html',
  styleUrl: './kubera.component.scss'
})
export class KuberaComponent {
  godDetail = {
    mainbg: 'assets/images/kubera_god.png',
    gifimg: 'assets/images/kuber.gif',
    name: 'Kubera',
    desc: '(God of treasures)',
    symbol: 'KBR',
    cName: 'Kuber',
    totSupply: '50,000,000,000'      
  }
}
