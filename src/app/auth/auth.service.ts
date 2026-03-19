import { Injectable, ChangeDetectorRef } from '@angular/core';
import { Observable, Subscriber } from 'rxjs';
import Web3 from 'web3';

declare let window: any;

const Ethereum = (window as any).ethereum;
const web3 = new Web3(window.ethereum);


export type WalletTypes = 'metamask';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  walletAddress: any;

  isLoggedin = false;

  providerType: any = Ethereum;

  constructor() {
    this.setDefaultProvider();
  }

  setDefaultProvider() {
    const web3 = new Web3(
      'https://data-seed-prebsc-1-s1.binance.org:8545/'
    );
  }

  updateProvider(WalletType?: WalletTypes) {
    return new Observable((subscriber) => {
      if (!WalletType) {
        let localWallet: any = localStorage.getItem('WalletType');
        WalletType = localWallet;
      }

      switch (WalletType) {
        case 'metamask':
          this.providerType = Ethereum;
          break;
        default:
          break;
      }

      const web3 = new Web3(this.providerType);
      subscriber.next(true);
      this.stopSubscribe(subscriber);
    });
  }

  isWalletAdded(WalletType: WalletTypes) {
    return new Observable((subscriber) => {
      let isWalletAdded: any = false;

      switch (WalletType) {
        case 'metamask':
          if (Ethereum != undefined) {
            isWalletAdded = true;
          }
          break;

        default:
          if (Ethereum != undefined) {
            isWalletAdded = true;
          }
          break;
      }

      subscriber.next(isWalletAdded);
      this.stopSubscribe(subscriber);
    });
  }

  CheckChainId() {
    return new Observable((subscriber) => {

      web3.eth.getChainId().then((netId: any) => {
        if (netId == 97) {
          subscriber.next(true);
          this.stopSubscribe(subscriber);
        } else {
          subscriber.next(false);
          this.stopSubscribe(subscriber);
        }
      })
    });
  }

  ConnectWallet(WalletType: WalletTypes) {
    return new Observable((subscriber) => {
      this.isWalletAdded(WalletType).subscribe((isWalletAdded) => {
        if (!isWalletAdded) {
          let errorMsg = {
            message: 'Kindly check or install the ' + WalletType,
            status: false,
          };
          subscriber.next(errorMsg);
          this.stopSubscribe(subscriber);
        } else {
          this.updateProvider(WalletType).subscribe((suc) => {
            if (WalletType == 'metamask') {
              this.CheckChainId().subscribe((sucCheckChainId) => {
                if (sucCheckChainId) {
                  this.ConnectProviderWallet(WalletType).subscribe((sucWallet) => {
                    subscriber.next(sucWallet);
                    this.stopSubscribe(subscriber);
                  });
                } else {
                  if (window.ethereum) {
                    try {
                      window.ethereum.request({
                        method: "wallet_switchEthereumChain",
                        params: [{ chainId: "0x61" }],
                      });
                      console.log("Network switched successfully");
                    } catch (error: any) {
                      if (error.code === 4902) {
                        this.addNetwork();
                      } else {
                        console.error("Error switching network:", error);
                      }
                    }
                  }
                }
              });
            } else {
              this.ConnectProviderWallet(WalletType).subscribe((sucProviderWallet) => {
                subscriber.next(sucProviderWallet);
                this.stopSubscribe(subscriber);
              });
            }
          });
        }
      });
    });
  }

  async addNetwork() {
    try {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        chainId: '0x61',
        params: [{
          chainId: "0x61",
          chainName: 'Biance Testnet',
          blockExplorerUrls: ['https://testnet.bscscan.com/'],
          nativeCurrency: {
            name: 'Biance Testnet',
            decimals: 18,
            symbol: 'BNB',
          },
          rpcUrls: ['https://data-seed-prebsc-1-s1.binance.org:8545/'],
        }]
      });
      console.log("Network added successfully");
    } catch (error) {
      console.error("Error adding network:", error);
    }
  }

  ConnectProviderWallet(WalletType: any) {
    var thisNew = this;

    return new Observable((subscriber) => {
      this.providerType
        .enable()
        .then((accounts: any) => {
          if (accounts.length > 0) {
            let first = accounts[0].substring(0, 3);
            let last = accounts[0].substring(38, 42);
            let shortAcc = `${first}...${last}`;

            this.isLoggedin = true;

            this.walletAddress = accounts[0];

            localStorage.setItem('WalletType', WalletType || '');
            localStorage.setItem('walletAddress', accounts[0]);
            localStorage.setItem('shortAddress', shortAcc)

            let successMsg = {
              message: 'Login Success',
              status: true,
              address: accounts[0],
              shortAddress: shortAcc,
            };

            this.providerType.on('disconnect', (error: any, payload: any) => {
              console.log(error, 'error');
              console.log(payload, 'payload');
            });

            subscriber.next(successMsg);
            this.stopSubscribe(subscriber);
          }
        })
        .catch((err: any) => {
          let errorMsg = {
            message: err.message,
            status: false,
          };
          subscriber.next(errorMsg);
          this.stopSubscribe(subscriber);
        });
    });
  }

  GetAccount() {
    return new Observable((subscriber: any) => {
      if (!this.isLoggedin) {
        let errorMsg = {
          message: 'Kindly login the wallet',
          status: false,
        }; JSON
        subscriber.next(errorMsg);
        this.stopSubscribe(subscriber);
      }
      const web3 = new Web3(window.ethereum);

      this.updateProvider().subscribe((suc) => {


        web3.eth.getAccounts().then((accounts: any) => {
          if (accounts.length > 0) {
            let first = accounts[0].substring(0, 3);
            let last = accounts[0].substring(38, 42);
            let shortAcc = `${first}...${last}`;

            let successMsg = {
              message: 'Account Get Success',
              status: true,
              address: accounts[0],
              shortAddress: shortAcc,
            };
            subscriber.next(successMsg);
            this.stopSubscribe(subscriber);
          }
        });
      });
    });
  }

  stopSubscribe(subscriber: any) {
    if (subscriber) {
      subscriber.unsubscribe();
    }
  }
}
