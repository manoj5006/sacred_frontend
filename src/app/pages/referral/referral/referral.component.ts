import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ApiCallService } from '../../../../service/api-call.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
declare var window: any;
@Component({
  selector: 'app-referral',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './referral.component.html',
  styleUrl: './referral.component.scss'
})
export class ReferralComponent implements OnInit {
  localstorage: any = localStorage;
  resList: any;
  constructor(private api: ApiCallService, private toastr: ToastrService,private router: Router,private spinner: NgxSpinnerService) { 
    const urlSegments = this.router.url.split('/').filter(segment => segment);
    console.log("🚀 ~ HeaderComponent ~ urlSegments:", urlSegments)
    console.log("🚀 ~ HeaderComponent ~ urlSegments:", urlSegments[0])
    if(urlSegments[0] == 'referral' && urlSegments[1] == 'undefined'){
      this.localstorage.setItem('referralId',urlSegments[1]),
      this.router.navigate(['/home'])
    }
  }
  referral: any;
  referralLink: any;

  ngOnInit(): void {
    this.getReferral();
    this.getReferralFee();
  }

  getReferral() {
    this.spinner.show()
    this.api.post('user/getReferral', { walletAddress: this.localstorage.getItem('walletAddress') }).subscribe((res: any) => {
      if(res.status){
        this.spinner.hide()
        this.referral = res.data;
        this.referralLink = `http://localhost:4200/referral/${this.referral.referralCode.slice(0, 3)}...${this.referral.referralCode.slice(-3)}`;
      }

    });
  }

  getReferralFee() {
    this.spinner.show()
    this.api.post('user/getOneReferalList', { address: this.localstorage.getItem('walletAddress') }).subscribe((res: any) => {
      if(res.status){
        this.spinner.hide()
        this.resList = res.data;
        for (let i = 0; i < this.resList.length; i++) {
          this.resList[i].fee = window.web3.utils.fromWei(this.resList[i].fee, 'ether');
        }
      }

    });
  }



  copyToClipboard(text: string) {
    this.spinner.show()
    navigator.clipboard.writeText(text);
    this.spinner.hide()
    this.toastr.success('Link copied!');
    // Optional: Add a toast or alert to show "Link copied!"
  }
}
