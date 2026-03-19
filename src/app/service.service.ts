import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth/auth.service';
import { ContractService } from './contract/contract.service';
import { environment } from '../environments/environment.prod';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class serviceService {
  private secretKey = environment.key;

  constructor(public httpClient: HttpClient, public contractService: ContractService, public authService: AuthService, public router: Router) { }


  httpOptions = {
    headers: new HttpHeaders({
      'content-type': 'application/json'
    })
  }


  encrypt(data: string): string {
    return CryptoJS.AES.encrypt(data, this.secretKey).toString();
  }

  decrypt(cipherText: string): string {
    const bytes = CryptoJS.AES.decrypt(cipherText, this.secretKey);
    return bytes.toString(CryptoJS.enc.Utf8);
  }

  getData(url: any) {
    return this.httpClient.post(environment.baseUrl + url, this.httpOptions)
  }
  postData(url: any, data: any) {
    return this.httpClient.post(environment.baseUrl + url, data, this.httpOptions)
  }


  async preparehash(id: any, blockExpiry: any, to: any) {
    return new Promise(async (resolve, reject) => {
      this.contractService.ICOContract().then(async (Contract: any) => {
        var Orderhash = await Contract.methods.prepareHash(id, blockExpiry, to).call()
        resolve(Orderhash)
      });

    });

  }

  buywithBNB(
    buyWithBNB: any,
    _targetToken: any,
    _ref: any,
    user: any,
    amount: any,
    blockExpiry: any,
    sig: any
  ) {
    return new Observable((subscriber) => {
      this.contractService.ICOContract().then((Contract: any) => {

        Contract.methods
          .buyWithBNB(
            _targetToken,
            _ref,
            user,
            amount,
            blockExpiry,
            sig
          )
          .send({
            from: this.authService.walletAddress,
            gas: 210000,
            value: buyWithBNB
          })
          .on('confirmation', (result: any) => { })
          .on('receipt', async (result: any) => {
            const sucMsg = {
              status: true,
              step: 2,
              message: 'BNB bought Successfully',
              result: result,
            }

            subscriber.next(sucMsg);
            this.stopSubscribe(subscriber);
          })
          .on('error', async (error: any) => {
            const sucMsg = {
              status: false,
              message: 'error',
              error: error
            };
            subscriber.next(sucMsg);
            this.stopSubscribe(subscriber);
          });
      });
    });
  }

  buyWithUsdt(
    _targetToken: any,
    _ref: any,
    user: any,
    amount: any,
    blockExpiry: any,
    sig: any
  ) {
    console.log("🚀 ~ serviceService ~ sig:", sig)
    console.log("🚀 ~ serviceService ~ blockExpiry:", blockExpiry)
    console.log("🚀 ~ serviceService ~ amount:", amount)
    console.log("🚀 ~ serviceService ~ user:", user)
    console.log("🚀 ~ serviceService ~ _ref:", _ref)
    console.log("🚀 ~ serviceService ~ _targetToken:", _targetToken)
    return new Observable((subscriber) => {
      this.contractService.ICOContract().then((Contract: any) => {

        Contract.methods
          .buyWithUsdt(
            _targetToken,
            _ref,
            user,
            amount,
            blockExpiry,
            sig
          )
          .send({
            from: this.authService.walletAddress,
            gas: 210000,
            value: 0
          })
          .on('confirmation', (result: any) => { })
          .on('receipt', async (result: any) => {
            const sucMsg = {
              status: true,
              step: 2,
              message: 'USDT bought Successfully',
              result: result,
            }

            subscriber.next(sucMsg);
            this.stopSubscribe(subscriber);
          })
          .on('error', async (error: any) => {
            const sucMsg = {
              status: false,
              message: 'error',
              error: error
            };
            subscriber.next(sucMsg);
            this.stopSubscribe(subscriber);
          });
      });
    });
  }

  calculateOutputAmountForBNB(_target: any, _inputAmt: any) {
    return new Promise(async (resolve, reject) => {
      this.contractService.ICOContract().then(async (Contract: any) => {
        let outputAmtBNB = await Contract.methods.calculateOutputAmountForBNB(_target, _inputAmt).call()
        resolve(outputAmtBNB)
      });
    });
  }

  calculateOutputAmountForUsdt(_target: any, _inputAmt: any) {
    return new Promise(async (resolve, reject) => {
      this.contractService.ICOContract().then(async (Contract: any) => {
        let outputAmtUSDT = await Contract.methods.calculateOutputAmountForUsdt(_target, _inputAmt).call()
        resolve(outputAmtUSDT)
      });
    });
  }

  async balanceOf(account: any, tokenSymbol: any) {
    let method: any;
    if (tokenSymbol == 'USDT') {
      method = this.contractService.USDTContract()
    }
    if (tokenSymbol == 'KBR') {
      method = this.contractService.KBRContract()
    }
    if (tokenSymbol == 'GNH') {
      method = this.contractService.GNHContract()
    }
    if (tokenSymbol == 'HNM') {
      method = this.contractService.HNMContract()
    }
    if (tokenSymbol == 'NDI') {
      method = this.contractService.NDIContract()
    }
    if (tokenSymbol == 'RKC') {
      method = this.contractService.RKCContract()
    }
    if (tokenSymbol == 'RAM') {
      method = this.contractService.RAMContract()
    }

    return new Promise(async (resolve, reject) => {
      method.then(async (Contract: any) => {
        let balance = await Contract.methods.balanceOf(account).call()
        resolve(balance)
      });
    });

  }

  approve(spender: any, amount: any) {
    return new Observable((subscriber) => {
      let approveContract: any;
      approveContract = this.contractService.USDTContract()
        .then((Contract: any) => {

          Contract.methods
            .approve(
              spender,
              amount
            )
            .send({
              from: this.authService.walletAddress,
              // gas: 210000,
            })
            .on('confirmation', (result: any) => { })
            .on('receipt', async (result: any) => {
              const sucMsg = {
                status: true,
                step: 2,
                message: 'Approved Successfully',
                result: result,
              }

              subscriber.next(sucMsg);
              this.stopSubscribe(subscriber);
            })
            .on('error', async (error: any) => {
              const sucMsg = {
                status: false,
                message: 'error',
                error: error
              };
              subscriber.next(sucMsg);
              this.stopSubscribe(subscriber);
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
