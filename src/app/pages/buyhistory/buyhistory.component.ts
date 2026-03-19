import { Component } from '@angular/core';
import { ApiCallService } from '../../../service/api-call.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-buyhistory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './buyhistory.component.html',
  styleUrl: './buyhistory.component.scss'
})
export class BuyhistoryComponent {
  localstorage: any=localStorage;
  buyHistory:any=[]

  constructor(private api: ApiCallService ,private toastr: ToastrService,private spinner: NgxSpinnerService) {
    this.getBuyHistory();

  }
  
    ngOnInit(): void {
    }
  
    copyToClipboard(text: string) {
      navigator.clipboard.writeText(text);
      this.toastr.success('Link copied!');
      // Optional: Add a toast or alert to show "Link copied!"
  }

  getBuyHistory(){
    this.spinner.show();
    this.api.post('user/getBuyHistory',{userAddress:this.localstorage.getItem('walletAddress')}).subscribe((res:any)=>{
      if(res.status){
        this.spinner.hide();
        this.buyHistory=res.buyHistory;
      }
      else{
        this.spinner.hide();
        this.toastr.error(res.message);
      }
      this.spinner.hide();
    })
  }

}
