import { AfterViewInit, Component, ViewChild } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexXAxis,
  ApexGrid,
  ApexTooltip,
  NgApexchartsModule
} from 'ng-apexcharts';
import { toPersianNumber } from '../../../../../app/shared/utils/number.utils';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  grid: ApexGrid;
  colors: string[];
  tooltip: ApexTooltip;
};

@Component({
  selector: 'app-basic',
  templateUrl: './basic.html',
  imports: [NgApexchartsModule],
  styleUrls: ['./basic.css']
})
export class BasicChartComponent implements AfterViewInit {
  @ViewChild('chart') chart!: ChartComponent;
  public chartOptions: ChartOptions;

  ngAfterViewInit() {}

  constructor() {
    this.chartOptions = {
      series: [
        {
          name: 'حجم سفارش',
          data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380]
        }
      ],
      chart: {
        type: 'bar',
        height: 300,
        toolbar: { show: false },
        fontFamily: 'IRANYekanX, sans-serif'
      },
      plotOptions: {
        bar: {
          horizontal: true,
          borderRadius: 5,
          barHeight: '62%'
        }
      },
      dataLabels: {
        enabled: false
      },
      grid: {
        borderColor: '#E2E8F0',
        strokeDashArray: 4,
        xaxis: { lines: { show: true } },
        yaxis: { lines: { show: false } }
      },
      xaxis: {
        categories: [
          'کره جنوبی',
          'کانادا',
          'اسپانیا',
          'هلند',
          'ایتالیا',
          'فرانسه',
          'ژاپن',
          'آمریکا',
          'چین',
          'آلمان'
        ],
        labels: {
          style: {
            colors: '#64748B',
            fontSize: '11px'
          }
        },
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: {
        labels: {
          style: {
            colors: '#64748B',
            fontSize: '11px'
          }
        }
      },
      colors: ['#3B82F6'],
      tooltip: {
        y: {
          formatter: (val: any) => `${toPersianNumber(val)} سفارش`
        }
      }
    };
  }
}
