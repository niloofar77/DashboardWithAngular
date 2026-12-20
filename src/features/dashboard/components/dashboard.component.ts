import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LineChartComponent } from '../chart/lineChart/components/linechart';
import { HeatMapComponent } from '../chart/heatmap/components/heatmap';
import { candleChartComponent } from '../chart/candel/components/candle';
import { BasicChartComponent } from '../chart/basic/components/basic';
import { AuthService } from '../../auth/services/auth.service';
import { toPersianNumber } from '../../../app/shared/utils/number.utils';

export type TimeRange = '7d' | '30d' | '1y';

export interface KpiCard {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  subtext: string;
  accent: 'primary' | 'secondary' | 'amber' | 'emerald';
}

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    LineChartComponent,
    HeatMapComponent,
    candleChartComponent,
    BasicChartComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  role: string | null = null;
  selectedRange: TimeRange = '30d';
  exportMessage: string | null = null;

  private readonly kpiByRange: Record<TimeRange, KpiCard[]> = {
    '7d': [
      {
        id: 'revenue',
        label: 'فروش هفته جاری',
        value: `${toPersianNumber('482.5')} میلیون`,
        change: `+${toPersianNumber('6.4')}%`,
        trend: 'up',
        subtext: 'نسبت به هفته گذشته',
        accent: 'primary'
      },
      {
        id: 'users',
        label: 'کاربران فعال',
        value: toPersianNumber('3,840'),
        change: `+${toPersianNumber('4.1')}%`,
        trend: 'up',
        subtext: 'جلسات یکتا در ۷ روز',
        accent: 'secondary'
      },
      {
        id: 'conversion',
        label: 'نرخ تبدیل',
        value: `${toPersianNumber('4.85')}%`,
        change: `-${toPersianNumber('0.3')}%`,
        trend: 'down',
        subtext: 'هدف هفتگی: ۵٪',
        accent: 'amber'
      },
      {
        id: 'index',
        label: 'شاخص بازار',
        value: toPersianNumber('6,606'),
        change: `+${toPersianNumber('2.2')}%`,
        trend: 'up',
        subtext: 'بسته شدن آخرین کندل',
        accent: 'emerald'
      }
    ],
    '30d': [
      {
        id: 'revenue',
        label: 'فروش کل ماهانه',
        value: `${toPersianNumber('1,840')} میلیون`,
        change: `+${toPersianNumber('14.8')}%`,
        trend: 'up',
        subtext: 'نسبت به ماه گذشته',
        accent: 'primary'
      },
      {
        id: 'users',
        label: 'کاربران فعال ماهانه',
        value: toPersianNumber('12,480'),
        change: `+${toPersianNumber('9.2')}%`,
        trend: 'up',
        subtext: 'میانگین روزانه ۴۱۶ کاربر',
        accent: 'secondary'
      },
      {
        id: 'conversion',
        label: 'نرخ تبدیل سفارش',
        value: `${toPersianNumber('5.24')}%`,
        change: `+${toPersianNumber('0.8')}%`,
        trend: 'up',
        subtext: 'بالاتر از میانگین فصل',
        accent: 'amber'
      },
      {
        id: 'index',
        label: 'شاخص عملیاتی',
        value: toPersianNumber('6,606'),
        change: `-${toPersianNumber('1.1')}%`,
        trend: 'down',
        subtext: 'نوسان محدود در ۳۰ روز',
        accent: 'emerald'
      }
    ],
    '1y': [
      {
        id: 'revenue',
        label: 'درآمد سالانه',
        value: `${toPersianNumber('21.6')} میلیارد`,
        change: `+${toPersianNumber('28.4')}%`,
        trend: 'up',
        subtext: 'رشد پایدار ۱۲ ماهه',
        accent: 'primary'
      },
      {
        id: 'users',
        label: 'کل کاربران ثبت‌شده',
        value: toPersianNumber('84,920'),
        change: `+${toPersianNumber('19.5')}%`,
        trend: 'up',
        subtext: 'نرخ بازگشت ۷۲٪',
        accent: 'secondary'
      },
      {
        id: 'conversion',
        label: 'میانگین نرخ تبدیل',
        value: `${toPersianNumber('5.10')}%`,
        change: `+${toPersianNumber('1.4')}%`,
        trend: 'up',
        subtext: 'بهترین عملکرد در پاییز',
        accent: 'amber'
      },
      {
        id: 'index',
        label: 'میانگین شاخص سال',
        value: toPersianNumber('6,584'),
        change: `+${toPersianNumber('11.3')}%`,
        trend: 'up',
        subtext: 'سقف سالانه: ۶,۶۵۱',
        accent: 'emerald'
      }
    ]
  };

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.role = this.authService.getRole();
  }

  get kpis(): KpiCard[] {
    return this.kpiByRange[this.selectedRange];
  }

  setRange(range: TimeRange): void {
    this.selectedRange = range;
  }

  exportSummary(): void {
    this.exportMessage = 'گزارش خلاصه شاخص‌ها آماده شد.';
    setTimeout(() => {
      this.exportMessage = null;
    }, 3000);
  }
}
