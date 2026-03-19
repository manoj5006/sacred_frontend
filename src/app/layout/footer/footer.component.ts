import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiCallService } from '../../../service/api-call.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  public currentYear = new Date().getFullYear();
  emailForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder,
     private apiCallService: ApiCallService,
      private spinner: NgxSpinnerService,
      private toastr: ToastrService) {
    this.emailForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get f() { return this.emailForm.controls; }

  onSubmit() {
    
    if (this.emailForm.valid) {
      this.spinner.show();
    this.submitted = true;
      this.apiCallService.post('user/subscribe', this.emailForm.value).subscribe((res: any) => {
        if (res.status) {
          this.spinner.hide();
          this.toastr.success(res.message);
        }
        else {
          this.spinner.hide();
          this.toastr.error(res.message);
        }
      }, (error: any) => {
        this.spinner.hide();
        this.toastr.error(error.message);
      });
      console.log('Form submitted:', this.emailForm.value);
      this.emailForm.reset();
      this.submitted = false;
    }
  }
}
