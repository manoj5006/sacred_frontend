import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BasicService {
  ICOABI: any;
  USDTABI: any;
  KBRABI: any;
  GNHABI: any;
  HNMABI: any;
  NDIABI: any;
  RKCABI: any;
  RAMABI: any;


  ContractDetails = {
    ICOContract: '0x9F306d766eA073fFb6FF8A6724CBD3E55f6Ab52C',
    USDTContract: '0xA1Dc1dEC62bF03897933B557a88762D901736bC6',
    KBRContract: '0x8A3E15f8cbd90F2121851cA6CFC1Ed903c846EC8',
    GNHContract: '0x17bE4f02972d1B92c3C2F1fDc0019AAf43e0027D',
    HNMContract: '0x0F78a4713a634687654d5b9BFD86ecD833A7D9a4',
    NDIContract: '0xE9F87C2ac016F7e5DCf96F6D2925F61bbAed0459',
    RKCContract: '0x390Bd4aB7708580DE32E82924560a96cb67a35C7',
    RAMContract: '0x44e68Afc250fAdf10A123D205e533Aa0874EeD42'
  };


  constructor(private httpClient: HttpClient) { }

  public getTokenAbi() {
    return new Observable((subscriber) => {
      this.httpClient.get('assets/abi.json').subscribe((suc: any) => {
        console.log("🚀 ~ BasicService ~ this.httpClient.get ~ suc:", suc)
        this.ICOABI = suc.ICOABI;
        this.USDTABI = suc.USDTABI;
        this.KBRABI = suc.KBRABI;
        this.GNHABI = suc.GNHABI;
        this.HNMABI = suc.HNMABI;
        this.NDIABI = suc.NDIABI;
        this.RKCABI = suc.RKCABI;
        this.RAMABI = suc.RAMABI;
        subscriber.next(true);
        this.stopSubscribe(subscriber);

      });
    });
  }

  stopSubscribe(subscriber: any) {
    if (subscriber) {
      subscriber.unsubscribe();
    }
  }
}
