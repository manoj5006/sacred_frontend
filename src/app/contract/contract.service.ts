import { Injectable } from '@angular/core';
import { BasicService } from '../blockchain/basic.service';
import Web3 from 'web3';

declare let window: any;

@Injectable({
  providedIn: 'root',
})
export class ContractService {
  constructor(private basicService: BasicService) {
    this.loadWeb3();
  }

  isWeb3() {
    if (window.ethereum) {
      return true;
    } else {
      return false;
    }
  }

  public async loadWeb3() {
    if (window.ethereum) {
      window.web3 = new Web3(window.ethereum);
      await window.eth_requestAccounts;
    } else if (window.web3) {
      window.web3 = new Web3(window.web3.currentProvider);
    } else {
      console.error("No Ethereum provider found. Install MetaMask!");
    }
  }


  public async ICOContract() {
    if (this.isWeb3()) {
      return new Promise(async (resolve, reject) => {
        let Contract = await new window.web3.eth.Contract(
          this.basicService.ICOABI,
          this.basicService.ContractDetails.ICOContract
        );
        resolve(Contract);
      });
    }
    return "Something went wrong"
  }

  public async USDTContract() {
    if (this.isWeb3()) {
      return new Promise(async (resolve, reject) => {
        let Contract = await new window.web3.eth.Contract(
          this.basicService.USDTABI,
          this.basicService.ContractDetails.USDTContract
        );
        resolve(Contract);
      });
    }
    return "Something went wrong"
  }

  
  public async KBRContract() {
    if (this.isWeb3()) {
      return new Promise(async (resolve, reject) => {
        let Contract = await new window.web3.eth.Contract(
          this.basicService.KBRABI,
          this.basicService.ContractDetails.KBRContract
        );
        resolve(Contract);
      });
    }
    return "Something went wrong"
  }

  public async GNHContract() {
    if (this.isWeb3()) {
      return new Promise(async (resolve, reject) => {
        let Contract = await new window.web3.eth.Contract(
          this.basicService.GNHABI,
          this.basicService.ContractDetails.GNHContract
        );
        resolve(Contract);
      });
    }
    return "Something went wrong"
  }

  public async HNMContract() {
    if (this.isWeb3()) {
      return new Promise(async (resolve, reject) => {
        let Contract = await new window.web3.eth.Contract(
          this.basicService.HNMABI,
          this.basicService.ContractDetails.HNMContract
        );
        resolve(Contract);
      });
    }
    return "Something went wrong"
  }

  public async NDIContract() {
    if (this.isWeb3()) {
      return new Promise(async (resolve, reject) => {
        let Contract = await new window.web3.eth.Contract(
          this.basicService.NDIABI,
          this.basicService.ContractDetails.NDIContract
        );
        resolve(Contract);
      });
    }
    return "Something went wrong"
  }

  public async RKCContract() {
    if (this.isWeb3()) {
      return new Promise(async (resolve, reject) => {
        let Contract = await new window.web3.eth.Contract(
          this.basicService.RKCABI,
          this.basicService.ContractDetails.RKCContract
        );
        resolve(Contract);
      });
    }
    return "Something went wrong"
  }

  public async RAMContract() {
    if (this.isWeb3()) {
      return new Promise(async (resolve, reject) => {
        let Contract = await new window.web3.eth.Contract(
          this.basicService.RAMABI,
          this.basicService.ContractDetails.RAMContract
        );
        resolve(Contract);
      });
    }
    return "Something went wrong"
  }


}
