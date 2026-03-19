import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { AuthService } from '../../auth/auth.service';
import { ToastrService } from 'ngx-toastr';
import { AccountsService } from '../../accounts/accounts.service';
import { serviceService } from '../../service.service';
import { NgxSpinner, NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
declare let window: any

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, CollapseModule,NgxSpinnerModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isCollapsed = true;
  walletConnected: any;
  localstorage: any = localStorage;

  constructor(public authService: AuthService, public toastr: ToastrService, public accountsService: AccountsService, public service: serviceService,private spinner: NgxSpinnerService,
    private route : ActivatedRoute ,private router : Router
  ) {
   

    console.log("🚀 ~ HeaderComponent ~ this.route.url:", this.router.url)
    const urlSegments = this.router.url.split('/').filter(segment => segment);
    console.log("🚀 ~ HeaderComponent ~ urlSegments:", urlSegments)
    if(urlSegments[0] == 'referral' && urlSegments[1] != 'undefined'){
      this.localstorage.setItem('referralId',urlSegments[1])
    }
    this.walletConnected = localStorage.getItem('shortAddress')
  }

  ngOnInit() {
    if (this.walletConnected == null) {
      this.walletConnected = 'Connect Wallet';
    }
    this.accountChanged()
    this.switchNetwork()
  }

  accountChanged() {
    window.ethereum.on('accountsChanged', function () {
      location.reload()
    })
  }



  switchNetwork() {
    if (window.ethereum) {
      window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0x61" }],
      });
    }

  }


  metamaskConnect() {
    this.spinner.show();
    this.authService.ConnectWallet('metamask').subscribe((msg: any) => {
      if (msg.status) {
        this.spinner.hide();
        console.log("🚀 ~ NavbarComponent ~ this.authService.ConnectWallet ~ msg:", msg)
      }
      this.accountsService.getCoinBalance().subscribe((res: any) => {
        console.log("ressss", res);
        this.spinner.hide();
        localStorage.setItem('coinBalance', res.balance)
        let coinName = "BNB"
        localStorage.setItem('tokenName', coinName)
      })
    }, (error: any) => {
      console.log(error);
    })

  }

  // connectWallet() {
  //   this.authService.ConnectWallet('metamask').subscribe((suc: any) => {
  //     this.authService.ConnectProviderWallet('metamask').subscribe((data: any) => {
  //       console.log("🚀 ~ HeaderComponent ~ this.authService.ConnectProviderWallet ~ data:", data)
  //       if (data) {
  //         this.toastr.success("Wallet Connected Successfully")
  //         this.walletConnected = localStorage.getItem('shortAddress')
  //         location.reload()
  //       }
  //       else
  //         this.toastr.error("Wallet not Connected")
  //     })
  //   })
  // }

  connectWallet() {
    this.spinner.show();
    this.authService.ConnectWallet('metamask').subscribe((suc: any) => {
      this.authService.ConnectProviderWallet('metamask').subscribe((data: any) => {
        if (data) {
          this.walletConnected = localStorage.getItem('shortAddress')
          let registerdata = {
            walletAddress: this.authService.walletAddress,
            walletType: 'metamask',
            shortAddress: data.shortAddress,
            referedBy: ''
          }
          this.service.postData('user/register', registerdata).subscribe((register: any) => {
            console.log("🚀 ~ BuyCryptoComponent ~ this.service.postData ~ register:", register)
            if (register.status) {
              this.spinner.hide()
              this.toastr.success(register.message)
            }
            else {
              this.spinner.hide()
              this.toastr.success(register.message)
            }
          })
        }
        else{
          this.spinner.hide()
          this.toastr.error("Wallet not Connected")
        }
      })
    })
  }


}
