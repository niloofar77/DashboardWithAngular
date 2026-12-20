import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface NotificationItem {
  id: number;
  title: string;
  time: string;
  type: 'info' | 'warning' | 'success';
}

@Component({
  selector: 'app-notification-custom',
  imports: [CommonModule],
  templateUrl: './notification-custom.component.html',
  styleUrl: './notification-custom.component.css'
})
export class NotificationCustomComponent {
  @Output() close = new EventEmitter<void>();

  notifications: NotificationItem[] = [
    {
      id: 1,
      title: 'گزارش فروش ماهانه با موفقیت بروزرسانی شد',
      time: '۵ دقیقه پیش',
      type: 'success'
    },
    {
      id: 2,
      title: 'افزایش ۱۸٪ ترافیک در منطقه اروپا ثبت شد',
      time: '۲۴ دقیقه پیش',
      type: 'info'
    },
    {
      id: 3,
      title: 'بررسی نوسان غیرعادی در نمودار شمعی توصیه می‌شود',
      time: '۱ ساعت پیش',
      type: 'warning'
    }
  ];
  loading = false;

  closeNotification() {
    this.close.emit();
  }
}
