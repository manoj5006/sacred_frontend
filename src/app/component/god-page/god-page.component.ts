import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
interface GODDETAILS {
  mainbg: string,
  gifimg?: string,
  name: string,
  desc: string,
  symbol: string,
  cName: string,
  totSupply: string
}
@Component({
  selector: 'app-god-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './god-page.component.html',
  styleUrl: './god-page.component.scss'
})
export class GodPageComponent {
  @Input() godDetails: GODDETAILS = {
    mainbg: '',
    gifimg: '',
    name: '',
    desc: '',
    symbol: '',
    cName: '',
    totSupply: '',    
  }
}
