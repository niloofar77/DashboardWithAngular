import { AfterViewInit, Component, ViewChild } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexXAxis,
  ApexYAxis,
  ApexLegend,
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
  colors: string[];
  legend: ApexLegend;
};

@Component({
  selector: 'app-heatmap',
  templateUrl: './heatmap.html',
  imports: [NgApexchartsModule],
  styleUrls: ['./heatmap.css']
})
export class HeatMapComponent implements AfterViewInit {
  @ViewChild('chart') chart!: ChartComponent;
  public chartOptions: ChartOptions;

  ngAfterViewInit() {}

  constructor() {
    this.chartOptions = {
      series: [
        { name: 'معیار ۱', data: this.generateData(18, { min: 0, max: 90 }) },
        { name: 'معیار ۲', data: this.generateData(18, { min: 0, max: 90 }) },
        { name: 'معیار ۳', data: this.generateData(18, { min: 0, max: 90 }) },
        { name: 'معیار ۴', data: this.generateData(18, { min: 0, max: 90 }) },
        { name: 'معیار ۵', data: this.generateData(18, { min: 0, max: 90 }) },
        { name: 'معیار ۶', data: this.generateData(18, { min: 0, max: 90 }) },
        { name: 'معیار ۷', data: this.generateData(18, { min: 0, max: 90 }) },
        { name: 'معیار ۸', data: this.generateData(18, { min: 0, max: 90 }) },
        { name: 'معیار ۹', data: this.generateData(18, { min: 0, max: 90 }) }
      ],
      chart: {
        height: 300,
        type: 'heatmap',
        toolbar: { show: false },
        fontFamily: 'IRANYekanX, sans-serif'
      },
      dataLabels: {
        enabled: false
      },
      colors: ['#1E40AF'],
      plotOptions: {
        heatmap: {
          radius: 4,
          enableShades: false,
          colorScale: {
            ranges: [
              { from: 0, to: 22, name: 'کم', color: '#DBEAFE' },
              { from: 23, to: 45, name: 'متوسط', color: '#93C5FD' },
              { from: 46, to: 68, name: 'بالا', color: '#3B82F6' },
              { from: 69, to: 90, name: 'پیک', color: '#1E40AF' }
            ]
          }
        }
      },
      legend: {
        position: 'bottom',
        fontSize: '11px',
        labels: { colors: '#64748B' }
      },
      xaxis: {
        labels: {
          style: { colors: '#64748B', fontSize: '10px' }
        },
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: {
        labels: {
          style: { colors: '#64748B', fontSize: '11px' }
        }
      }
    };
  }

  public generateData(count: number, yrange: { min: number; max: number }) {
    const series = [];
    for (let i = 0; i < count; i++) {
      const x = 'ه' + toPersianNumber(i + 1);
      const y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
      series.push({ x, y });
    }
    return series;
  }
}
