import { Component, ViewChild } from '@angular/core';
import { AccountsService } from '../../accounts/accounts.service';
import { BasicService } from '../../blockchain/basic.service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';
import { serviceService } from '../../service.service';
import { BsModalRef, BsModalService, ModalModule } from 'ngx-bootstrap/modal';
import { FormsModule } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { RouterModule } from '@angular/router';
// import { SelectTokenComponent } from '../../component/modal/select-token/select-token.component';


declare let window: any


@Component({
  selector: 'app-buy-crypto',
  standalone: true,
  imports: [CommonModule, ModalModule, FormsModule, RouterModule],
  templateUrl: './buy-crypto.component.html',
  styleUrl: './buy-crypto.component.scss'
})



export class BuyCryptoComponent {
  walletConnected: any;
  balanceDisplay: any;
  walletAddress: any;
  towei: any;
  buyAmount: any
  tokens: any;
  BNBval: any;
  tokenSymbol: any;
  val1: any = 0;
  val2: any = 0;
  USDTval: any;
  tokenAddress: any;
  FromBalance: any;
  toBal: any
  referralId: any;
  referralAddress: any = '';
  @ViewChild('selectToken') selectToken!: any;
  @ViewChild('selectToken1') selectToken1!: any;
  logs: any;
  constructor(
    public authService: AuthService,
    public accountsService: AccountsService,
    public basicService: BasicService,
    public toastr: ToastrService,
    public service: serviceService,
    private spinner: NgxSpinnerService
  ) {
    this.basicService.getTokenAbi().subscribe((success) => {
      this.FromBalance = this.balance('USDT')
      this.toBal = this.tobalance('KBR')
    })

    if (localStorage.getItem('referralId') != null || localStorage.getItem('referralId') != undefined) {
      this.referralId = localStorage.getItem('referralId')
      this.service.postData('user/findAddressbyReferralId', { referralId: this.referralId }).subscribe((res: any) => {
        if (res.status) {
          this.referralAddress = res.user.walletAddress
          this.toastr.success(res.message)
        }
        else {
          this.toastr.error(res.message)
        }
      })
    }
  }

  selectedFromToken = 'USDT';

  public tokenList: any[] = [
    { img: 'assets/images/bnbCircleIcon.png', name: 'BNB', selected: true },
    { img: 'assets/images/usdtCircleIcon.png', name: 'USDT', selected: false },
  ]

  async clkSelectToken(value: string) {
    this.selectedFromToken = value;

    if (this.selectedFromToken == 'BNB') {
      let Balance = await window.web3.eth.getBalance(this.authService.walletAddress);
      let frombal = window.web3.utils.fromWei(Number(Balance), 'ether')
      this.FromBalance = Number(Number(frombal).toFixed(5));
      this.selectToken.hide()
    }
    else {
      this.balance(value)
      this.selectToken.hide()
    }

  }

  selectedToToken = 'KBR';

  public tokenToList1: any[] = [
    { img: 'assets/images/kuber.png', name: 'KBR', selected: true },
    { img: 'assets/images/ganesh.png', name: 'GNH', selected: false },
    { img: 'assets/images/hanuman.png', name: 'HNM', selected: false },
    { img: 'assets/images/nandhi.png', name: 'NDI', selected: false },
    { img: 'assets/images/krishnaimg.png', name: 'RKC', selected: false },
    { img: 'assets/images/sriram.png', name: 'RAM', selected: false },
  ]

  clkSelectToken1(value: string) {
    console.log("🚀 ~ BuyCryptoComponent ~ clkSelectToken ~ value:", value)
    this.selectedToToken = value;
    if (this.selectedToToken == value)
      this.tobalance(value)
    this.amountCal(value)
    this.selectToken1.hide()
  }


  ngOnInit(): void {
    if (typeof window.ethereum !== "undefined") {
      console.log("MetaMask is installed!");
    } else {
      console.log("Please install MetaMask!");
    }
    this.accountChanged()
    this.switchNetwork()
    this.walletConnected = localStorage.getItem('shortAddress')
    this.getTokens()
    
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
    this.authService.ConnectWallet('metamask').subscribe((msg: any) => {
      if (msg.status) {
        console.log("🚀 ~ NavbarComponent ~ this.authService.ConnectWallet ~ msg:", msg)
      }
      this.walletAddress = localStorage.getItem('WalletAddress')
      this.accountsService.getCoinBalance().subscribe((res: any) => {
        console.log("ressss", res);
        localStorage.setItem('coinBalance', res.balance)
        let coinName = "BNB"
        localStorage.setItem('tokenName', coinName)
      })
    }, (error: any) => {
      console.log(error);
    })

  }

  connectWallet() {
    this.spinner.show()
    this.authService.ConnectWallet('metamask').subscribe((suc: any) => {
      this.authService.ConnectProviderWallet('metamask').subscribe((data: any) => {
        if (data) {
          this.spinner.hide()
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
              this.toastr.error(register.message)
            }
          })
        }
        else
          this.toastr.error("Wallet not Connected")
      })
    })
  }

  accountChanged() {
    this.spinner.show()
    window.ethereum.on('accountsChanged', function () {
      location.reload()
    })
    this.spinner.hide()

  }

  balance(tokenSymbol: any) {
    this.spinner.hide()

    this.authService.ConnectWallet('metamask').subscribe((success) => {
      this.spinner.hide()

      this.authService.ConnectProviderWallet('metamask').subscribe(async (success) => {
        this.service.balanceOf(this.authService.walletAddress, tokenSymbol).then((res) => {
          this.spinner.hide()
          this.FromBalance = window.web3.utils.fromWei(Number(res), 'ether')
          console.log("🚀 ~ BuyCryptoComponent ~ this.service.balanceOf ~ res:", Number(res))
        })
        this.spinner.hide()
      })
      this.spinner.hide()
    })
    this.spinner.hide()
  }

  tobalance(tokenSymbol: any) {
    this.spinner.show()
    this.authService.ConnectWallet('metamask').subscribe((success) => {
      this.spinner.show()
      this.authService.ConnectProviderWallet('metamask').subscribe(async (success) => {
        this.spinner.show()
        this.service.balanceOf(this.authService.walletAddress, tokenSymbol).then((res) => {
          this.spinner.hide()
          let toBal = window.web3.utils.fromWei(Number(res), 'ether')
          console.log("🚀 ~ BuyCryptoComponent ~ this.service.balanceOf ~ res:", Number(res))
          this.toBal = Number(Number(toBal).toFixed(5));
        })
        this.spinner.hide()
      })
      this.spinner.hide()
    })
    this.spinner.hide()
  }


  getTokens() {
    this.service.postData('user/getToken', {}).subscribe((res: any) => {
      console.log("🚀 ~ BuyCryptoComponent ~ this.service.getData ~ res:", res)
      this.tokens = res.tokens
      console.log("🚀 ~ BuyCryptoComponent ~ this.service.postData ~ this.tokens:", this.tokens)
      this.amountCal(this.selectedToToken)
    })



  }


  amountCal(tokenSymbol: any) { // onkeyup
    console.log("🚀 ~ BuyCryptoComponent ~ amountCal ~ tokenSymbol:", tokenSymbol)

    let oneBNB = this.tokens.filter((item: any) => {
      if (item.tokenSymbol == tokenSymbol)
        return item.tokenBnbLastPrice
    })
    console.log("🚀 ~ BuyCryptoComponent ~ oneBNB ~ oneBNB:", oneBNB)
    this.BNBval = oneBNB[0].tokenBnbLastPrice;
    this.USDTval = oneBNB[0].tokenUsdtLastPrice

    this.tokenSymbol = oneBNB[0].tokenSymbol
    this.tokenAddress = oneBNB[0].tokenAddress

    // Amount entered in BNB field as val1 = 2 means kBR as 24 calculation below

    if (this.selectedFromToken == 'BNB') {
      let bnbval = (this.val1 * this.BNBval)
      this.val2 = Number(bnbval).toFixed(5)
    }
    else {
      let usdtval = (this.val1 * this.USDTval)
      this.val2 = Number(usdtval).toFixed(5)
    }

  }

  async buyBNB() {
    this.spinner.show()
    this.towei = window.web3.utils.toWei(this.val1, 'ether')

    console.log("🚀 ~ BuyCryptoComponent ~ buyBNB ~ towei:", this.towei)

    let buyWithBNB = this.towei
    let _targetToken = this.tokenAddress//token wants to buy //this.tokenAddress



    let _ref = this.referralAddress || "0xccD96A2E01C85a63E887D32DC8e5F4e20209241C" //referal address || admin address
    let user = this.authService.walletAddress //connected wallet address
    let amount = this.towei//amount wants to buy

    const blockNumber = await window.web3.eth.getBlockNumber();
    let blockExpiry = blockNumber + BigInt(30);
    let sig;

    console.log("🚀 ~ BuyCryptoComponent ~ buyBNB ~ blockExpiry:", blockExpiry)


    this.service.preparehash(amount, Number(blockExpiry), user).then((hash: any) => {
      console.log("🚀 ~ BuyCryptoComponent ~ this.service.preparehash ~ hash:", hash)
      let hashed = this.service.encrypt(hash)

      this.spinner.show()
      if (hash) {
        this.spinner.hide()
        this.service.postData('user/sign', { hash: hashed }).subscribe((signature: any) => {
          this.spinner.show()
          console.log("🚀 ~ BuyCryptoComponent ~ this.service.postData ~ signature:", signature)
          sig = this.service.decrypt(signature)
          this.service.buywithBNB(buyWithBNB, _targetToken, _ref, user, amount, Number(blockExpiry), sig).subscribe((buyRes: any) => {
            console.log("🚀 ~ BuyCryptoComponent ~ this.service.buywithBNB ~ buyRes:", buyRes.result)
            let result = buyRes.result
            this.logs = result.logs
            let length = this.logs.length

            let referalData = this.logs[length - 1].data
            console.log("🚀 ~ BuyCryptoComponent ~ this.service.buyWithUsdt ~ referalData:", referalData)

            const decoded = window.web3.eth.abi.decodeParameters(
              ['address', 'uint256', 'uint256', 'uint256', 'uint256'],
              referalData
            );

            console.log("decoded", decoded);
            console.log("decoded", decoded[3].toString())

            if (length > 0) {
              let data = {
                tokenAddress: _targetToken,
                referenceAddress: _ref,
                userAddress: user,
                tokenSymbol: this.tokenSymbol,
                buyAmount: this.val1,
                amountInWei: this.towei,
                transaction: buyRes.result
              }
              const formattedData = JSON.parse(JSON.stringify(data, (key, value) =>
                typeof value === 'bigint' ? value.toString() : value
              ));
              this.service.postData('user/buyTransaction', formattedData).subscribe((res: any) => {
                console.log("🚀 ~ BuyCryptoComponent ~ this.service.postData ~ res:", res)

                if (res.status) {
                  this.spinner.hide()
                  let referData = {
                    referer: decoded[0],
                    input: decoded[1].toString(),
                    output: decoded[2].toString(),
                    fee: decoded[3].toString(),
                    time: decoded[4].toString(),
                    user: this.authService.walletAddress
                  }

                  this.spinner.show()
                  this.service.postData('user/referalFee', referData).subscribe((fees: any) => {
                    if (fees.status) {
                      this.spinner.hide()
                      this.toastr.success(res.message)
                    }
                    else {
                      this.spinner.hide()
                      this.toastr.error(fees.message)
                    }
                  })
                }
                else {
                  this.toastr.error(res.message)
                }
              })
            }
            else {
              this.toastr.error(buyRes.message)
            }
          })
        })
      }
    })
  }

  async buyUsdt() {
    this.spinner.show()
    this.towei = window.web3.utils.toWei(this.val1, 'ether')

    let _targetToken = this.tokenAddress //token wants to buy
    let _ref = this.referralAddress || "0xccD96A2E01C85a63E887D32DC8e5F4e20209241C" //referal address || admin address
    let user = this.authService.walletAddress //connected wallet address
    let amount = this.towei//amount wants to buy

    const blockNumber = await window.web3.eth.getBlockNumber();
    let blockExpiry = blockNumber + BigInt(30);
    let sig;

    console.log("🚀 ~ BuyCryptoComponent ~ buyBNB ~ blockExpiry:", blockExpiry)

    this.service.approve(this.basicService.ContractDetails.ICOContract, this.towei + '0').subscribe((approved: any) => {

      if (approved) {
        this.spinner.hide()
        this.service.preparehash(amount, Number(blockExpiry), user).then((hash: any) => {
          console.log("🚀 ~ BuyCryptoComponent ~ this.service.preparehash ~ hash:", hash)
          let hashed = this.service.encrypt(hash)

          if (hash) {
            this.spinner.show()
            this.service.postData('user/sign', { hash: hashed }).subscribe((signature: any) => {
              console.log("🚀 ~ BuyCryptoComponent ~ this.service.postData ~ signature:", signature)
              sig = this.service.decrypt(signature)
              this.service.buyWithUsdt(_targetToken, _ref, user, amount, Number(blockExpiry), sig).subscribe((buyUSDTRes: any) => {
                console.log("🚀 ~ BuyCryptoComponent ~ this.service.buyUSDTRes ~ buyUSDTRes:", buyUSDTRes)

                let result = buyUSDTRes.result
                this.logs = result.logs
                let length = this.logs.length

                let referalData = this.logs[length - 1].data
                console.log("🚀 ~ BuyCryptoComponent ~ this.service.buyWithUsdt ~ referalData:", referalData)

                const decoded = window.web3.eth.abi.decodeParameters(
                  ['address', 'uint256', 'uint256', 'uint256', 'uint256'],
                  referalData
                );

                console.log("decoded", decoded);
                console.log("decoded", decoded[3].toString())

                if (length > 0) {
                  let data = {
                    tokenAddress: _targetToken,
                    referenceAddress: _ref,
                    userAddress: user,
                    tokenSymbol: this.tokenSymbol,
                    buyAmount: this.val1,
                    amountInWei: this.towei,
                    transaction: buyUSDTRes.result
                  }

                  const formattedData = JSON.parse(JSON.stringify(data, (key, value) =>
                    typeof value === 'bigint' ? value.toString() : value
                  ));

                  this.spinner.show()
                  this.service.postData('user/buyTransaction', formattedData).subscribe((res: any) => {
                    console.log("🚀 ~ BuyCryptoComponent ~ this.service.postData ~ res:", res)
                    if (res.status) {

                      let referData = {
                        referer: decoded[0],
                        input: decoded[1].toString(),
                        output: decoded[2].toString(),
                        fee: decoded[3].toString(),
                        time: decoded[4].toString(),
                        user: this.authService.walletAddress
                      }

                      this.service.postData('user/referalFee', referData).subscribe((fees: any) => {
                        if (fees.status) {
                          this.spinner.hide()
                          this.toastr.success(res.message)
                        }
                        else {
                          this.spinner.hide()
                          this.toastr.error(fees.message)
                        }
                      })
                    }
                    else {
                      this.spinner.hide()
                      this.toastr.error(res.message)
                    }
                  })

                }
                else {
                  this.spinner.hide()
                  this.toastr.error(buyUSDTRes.message)
                }
              })
            })
          }
        })
      }
      else {
        this.spinner.hide()
        this.toastr.error(approved.message)
      }
    })


  }

  isValidAmount(): boolean {
    if (!this.val1 || !this.val2) return false;

    // Check if values are valid numbers and greater than 0
    const val1Num = parseFloat(this.val1);
    const val2Num = parseFloat(this.val2);

    return !isNaN(val1Num) && !isNaN(val2Num) && val1Num > 0 && val2Num > 0;
  }

}
