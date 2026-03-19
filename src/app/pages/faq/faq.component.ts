import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../../layout/footer/footer.component';
import { AccordionModule } from 'ngx-bootstrap/accordion';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterModule, FooterComponent,AccordionModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})
export class FaqComponent {

  groups = [
    {
      title: 'How do I connect my MetaMask wallet?',
      content: 'To connect your MetaMask wallet, click the "Connect Wallet" button in the top right corner. Make sure you have MetaMask installed in your browser. Once connected, you can participate in the IDO and purchase our sacred tokens.'
    },
    {
      title: 'What is an IDO and how do I participate?',
      content: 'An IDO (Initial DEX Offering) is a fundraising method where tokens are offered directly to the public through a decentralized exchange. To participate in our IDO, connect your MetaMask wallet, ensure you have sufficient BNB for gas fees, and follow the purchase instructions on our platform.'
    },
    {
      title: 'Which tokens can I purchase?',
      content: 'We offer six sacred tokens: Ganesha, Kubera, Krishnan, Nandhini, Ram, and Hanuman. Each token represents different divine aspects and offers unique benefits. You can purchase any combination of these tokens during the presale period.'
    },
    {
      title: 'What is the minimum purchase amount?',
      content: 'The minimum purchase amount varies for each token. Please check the tokenomics section for specific details. We recommend purchasing enough tokens to benefit from our tiered rewards system.'
    },
    {
      title: 'How do I claim my tokens after purchase?',
      content: 'After a successful purchase, your tokens will be automatically added to your connected MetaMask wallet. You can view them by adding the token contract address to your MetaMask wallet. Detailed instructions will be provided after the purchase.'
    },
    {
      title: 'What are the benefits of holding sacred tokens?',
      content: 'Holding our sacred tokens provides various benefits including staking rewards, governance rights, and access to exclusive community events. Each token has unique utility and benefits as outlined in our tokenomics section.'
    }
  ];
  public faqCols = this.groups.length / 2;
}
