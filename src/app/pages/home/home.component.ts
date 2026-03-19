import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { TabsModule, TabDirective } from 'ngx-bootstrap/tabs'
import { FooterComponent } from '../../layout/footer/footer.component';
import { HighchartsChartModule } from 'highcharts-angular';
import * as Highcharts from 'highcharts';
import { RouterModule } from '@angular/router';
import { ApiCallService } from '../../../service/api-call.service';
import { NgxSpinnerService } from 'ngx-spinner';

interface TokenData {
  name: string;
  cName: string;
  cValue: string;
  symbol: string;
  totSupply: string;
  chartOptions: Highcharts.Options;
}

interface TokenDataMap {
  [key: string]: TokenData;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,
     TabsModule,
      AccordionModule,
       FooterComponent,
        RouterModule,
         HighchartsChartModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  countdownInterval: any  ;
  days: number = 0;
  hours: number = 0;
  minutes: number = 0;
  seconds: number = 0;
  constructor(private apiCall: ApiCallService,private spinner: NgxSpinnerService) {}
  public bodycls = document.getElementsByTagName('body')[0];
  lanchingDate:any

  
private startCountdown(date:any) {
  const targetDate = new Date(date);
  
  this.countdownInterval = setInterval(() => {
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();

    if (difference <= 0) {
      clearInterval(this.countdownInterval);
      this.days = 0;
      this.hours = 0;
      this.minutes = 0;
      this.seconds = 0;
      return;
    }

    this.days = Math.floor(difference / (1000 * 60 * 60 * 24));
    this.hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    this.minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    this.seconds = Math.floor((difference % (1000 * 60)) / 1000);
  }, 1000);
}


  groups = [
    {
      title: 'Why is Webflow the best nocode tool?',
      content: 'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure dolor'
    },
    {
      title: 'When did Webflow was founded?',
      content: 'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure dolor'
    },
    {
      title: 'Is NoCode the future of the web?',
      content: 'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure dolor'
    },
    {
      title: 'How to launch a Webflow website?',
      content: 'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure dolor'
    },
    {
      title: 'Who founded BRIX Templates?',
      content: 'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure dolor'
    },
    {
      title: 'Who are the Webflow founders?',
      content: 'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure dolor'
    }
  ];
  public faqCols = this.groups.length / 2 ;

  Highcharts: typeof Highcharts = Highcharts;
  activeTab: string = 'ganesha';
  selectedToken: TokenData = {
    name: '',
    cName: '',
    cValue: '',
    symbol: '',
    totSupply: '',
    chartOptions: {}
  };
  tokenData: TokenDataMap = {
    ganesha: {
      name: 'Ganesha',
      cName: 'Ganesha Token',
      cValue: 'BEP20',
      symbol: 'GNH',
      totSupply: '50,000,000,000',
      chartOptions: {
        chart: {
          type: 'pie',
          backgroundColor: 'transparent',
          plotBackgroundColor: undefined,
          plotBorderWidth: 0,
          plotShadow: false
        },
        title: {
          text: 'Ganesha Token Distribution',
          style: { color: '#ffffff' }
        },
        tooltip: {
          pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          style: { color: '#ffffff' }
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            innerSize: '50%',
            dataLabels: {
              enabled: true,
              format: '<b>{point.name}</b>: {point.percentage:.1f} %',
              style: { color: '#ffffff', textOutline: 'none' }
            }
          }
        },
        series: [{
          type: 'pie',
          name: 'Distribution',
          data: [
            { name: 'Presale', y: 18, color: '#2b908f' },
            { name: 'Company', y: 24, color: '#90ee7e' },
            { name: 'Marketing', y: 18, color: '#f45b5b' },
            { name: 'Others', y: 40, color: '#7798BF' }
          ]
        }]
      }
    },
    kuber: {
      name: 'Kuber',
      cName: 'Kubera Token',
      cValue: 'BEP20',
      symbol: 'KBR',
      totSupply: '40,000,000,000',
      chartOptions: {
        chart: {
          type: 'pie',
          backgroundColor: 'transparent',
          plotBackgroundColor: undefined,
          plotBorderWidth: 0,
          plotShadow: false
        },
        title: {
          text: 'Kubera Token Distribution',
          style: { color: '#ffffff' }
        },
        tooltip: {
          pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          style: { color: '#ffffff' }
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            innerSize: '50%',
            dataLabels: {
              enabled: true,
              format: '<b>{point.name}</b>: {point.percentage:.1f} %',
              style: { color: '#ffffff', textOutline: 'none' }
            }
          }
        },
        series: [{
          type: 'pie',
          name: 'Distribution',
          data: [
            { name: 'Presale', y: 20, color: '#2b908f' },
            { name: 'Company', y: 25, color: '#90ee7e' },
            { name: 'Marketing', y: 20, color: '#f45b5b' },
            { name: 'Others', y: 35, color: '#7798BF' }
          ]
        }]
      }
    },
    Radhakrishnan: {
      name: 'Radhakrishnan',
      cName: 'Radhakrishnan Token',
      cValue: 'BEP20',
      symbol: 'RKS',
      totSupply: '45,000,000,000',
      chartOptions: {
        chart: {
          type: 'pie',
          backgroundColor: 'transparent',
          plotBackgroundColor: undefined,
          plotBorderWidth: 0,
          plotShadow: false
        },
        title: {
          text: 'Krishnan Token Distribution',
          style: { color: '#ffffff' }
        },
        tooltip: {
          pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          style: { color: '#ffffff' }
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            innerSize: '50%',
            dataLabels: {
              enabled: true,
              format: '<b>{point.name}</b>: {point.percentage:.1f} %',
              style: { color: '#ffffff', textOutline: 'none' }
            }
          }
        },
        series: [{
          type: 'pie',
          name: 'Distribution',
          data: [
            { name: 'Presale', y: 22, color: '#2b908f' },
            { name: 'Company', y: 23, color: '#90ee7e' },
            { name: 'Marketing', y: 20, color: '#f45b5b' },
            { name: 'Others', y: 35, color: '#7798BF' }
          ]
        }]
      }
    },
    Nandhi: {
      name: 'Nandhi',
      cName: 'Nandhi Token',
      cValue: 'BEP20',
      symbol: 'NDN',
      totSupply: '35,000,000,000',
      chartOptions: {
        chart: {
          type: 'pie',
          backgroundColor: 'transparent',
          plotBackgroundColor: undefined,
          plotBorderWidth: 0,
          plotShadow: false
        },
        title: {
          text: 'Nandhini Token Distribution',
          style: { color: '#ffffff' }
        },
        tooltip: {
          pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          style: { color: '#ffffff' }
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            innerSize: '50%',
            dataLabels: {
              enabled: true,
              format: '<b>{point.name}</b>: {point.percentage:.1f} %',
              style: { color: '#ffffff', textOutline: 'none' }
            }
          }
        },
        series: [{
          type: 'pie',
          name: 'Distribution',
          data: [
            { name: 'Presale', y: 25, color: '#2b908f' },
            { name: 'Company', y: 20, color: '#90ee7e' },
            { name: 'Marketing', y: 20, color: '#f45b5b' },
            { name: 'Others', y: 35, color: '#7798BF' }
          ]
        }]
      }
    },
    sriram: {
      name: 'Sriram',
      cName: 'sriram Token',
      cValue: 'BEP20',
      symbol: 'SRM',
      totSupply: '30,000,000,000',
      chartOptions: {
        chart: {
          type: 'pie',
          backgroundColor: 'transparent',
          plotBackgroundColor: undefined,
          plotBorderWidth: 0,
          plotShadow: false
        },
        title: {
          text: 'Sriram Token Distribution',
          style: { color: '#ffffff' }
        },
        tooltip: {
          pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          style: { color: '#ffffff' }
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            innerSize: '50%',
            dataLabels: {
              enabled: true,
              format: '<b>{point.name}</b>: {point.percentage:.1f} %',
              style: { color: '#ffffff', textOutline: 'none' }
            }
          }
        },
        series: [{
          type: 'pie',
          name: 'Distribution',
          data: [
            { name: 'Presale', y: 30, color: '#2b908f' },
            { name: 'Company', y: 20, color: '#90ee7e' },
            { name: 'Marketing', y: 20, color: '#f45b5b' },
            { name: 'Others', y: 30, color: '#7798BF' }
          ]
        }]
      }
    },
    hanuman: {
      name: 'Hanuman',
      cName: 'Hanuman Token',
      cValue: 'BEP20',
      symbol: 'HNM',
      totSupply: '25,000,000,000',
      chartOptions: {
        chart: {
          type: 'pie',
          backgroundColor: 'transparent',
          plotBackgroundColor: undefined,
          plotBorderWidth: 0,
          plotShadow: false
        },
        title: {
          text: 'Hanuman Token Distribution',
          style: { color: '#ffffff' }
        },
        tooltip: {
          pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          style: { color: '#ffffff' }
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            innerSize: '50%',
            dataLabels: {
              enabled: true,
              format: '<b>{point.name}</b>: {point.percentage:.1f} %',
              style: { color: '#ffffff', textOutline: 'none' }
            }
          }
        },
        series: [{
          type: 'pie',
          name: 'Distribution',
          data: [
            { name: 'Presale', y: 35, color: '#2b908f' },
            { name: 'Company', y: 20, color: '#90ee7e' },
            { name: 'Marketing', y: 20, color: '#f45b5b' },
            { name: 'Others', y: 25, color: '#7798BF' }
          ]
        }]
      }
    }
  };

  ngOnInit() {
    this.bodycls.classList.add('hmepage');
    this.getLaunchingDate();
    this.selectedToken = this.tokenData[this.activeTab];
  }

  ngOnDestroy(){
    this.bodycls.classList.remove('hmepage');
  }
  
  onTabChange(godName: string) {
    this.activeTab = godName;
    this.selectedToken = this.tokenData[godName];
    console.log('Tab changed to:', godName);
    console.log('Selected token:', this.selectedToken);
  }

  getLaunchingDate(){
    this.spinner.show();
    this.apiCall.get('admin/getlanchingdate').subscribe((res: any) => {
        if(res.status){
          this.spinner.hide();
          this.lanchingDate = res.data;
          this.startCountdown(this.lanchingDate);
        }
    })
  }
}
