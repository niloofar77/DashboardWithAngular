import { AfterViewInit, Component, ViewChild } from '@angular/core';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexGrid,
  ApexFill,
  ApexTooltip,
  NgApexchartsModule,
  ApexYAxis
} from 'ng-apexcharts';
import { toPersianNumber } from '../../../../../app/shared/utils/number.utils';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  dataLabels: ApexDataLabels;
  grid: ApexGrid;
  stroke: ApexStroke;
  fill: ApexFill;
  colors: string[];
  tooltip: ApexTooltip;
};

@Component({
  selector: 'app-linechart',
  templateUrl: './linechart.html',
  imports: [NgApexchartsModule],
  styleUrls: ['./linechart.css']
})
export class LineChartComponent implements AfterViewInit {
  @ViewChild('chart') chart!: ChartComponent;
  public chartOptions: ChartOptions;

  constructor() {
    const data = [18, 41, 35, 51, 49, 62, 69, 91, 148, 132, 158, 174];

    this.chartOptions = {
      series: [
        {
          name: 'فروش ماهانه',
          data
        }
      ],
      chart: {
        height: 300,
        type: 'area',
        toolbar: { show: false },
        zoom: { enabled: false },
        fontFamily: 'IRANYekanX, sans-serif'
      },
      colors: ['#1E40AF'],
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: 'smooth',
        width: 2.5
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.32,
          opacityTo: 0.04,
          stops: [0, 95, 100]
        }
      },
      grid: {
        borderColor: '#E2E8F0',
        strokeDashArray: 4,
        padding: { left: 8, right: 8 }
      },
      yaxis: {
        labels: {
          formatter: (val) => toPersianNumber(Math.round(val)),
          style: {
            colors: ['#64748B'],
            fontSize: '11px'
          }
        }
      },
      tooltip: {
        y: {
          formatter: (val: any) => `${toPersianNumber(val)} میلیون`
        }
      },
      xaxis: {
        categories: [
          'فروردین',
          'اردیبهشت',
          'خرداد',
          'تیر',
          'مرداد',
          'شهریور',
          'مهر',
          'آبان',
          'آذر',
          'دی',
          'بهمن',
          'اسفند'
        ],
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          style: {
            colors: '#64748B',
            fontSize: '11px'
          }
        }
      }
    };
  }

  ngAfterViewInit() {}
}
