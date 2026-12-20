import { Component, OnInit, signal } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MenuComponent } from '../../../shared/menu/menu.component';
import { ThemeToggleComponent } from '../../../shared/theme-toggle/theme-toggle.component';
import { AuthService } from '../../../../features/auth/services/auth.service';
import { ThemeService } from '../../../core/services/theme.service';
import { BreadcrumbComponent } from '../../../shared/breadcrump/components/breadcrump';
import { decodeToken } from '../../../shared/utils/decodeToken';
import { SettingsService } from '../../../../features/settings2/services/settings.services';
import { TranslationService } from '../service/langService';
import { NotificationServiceService } from '../../../../features/notification-custom/services/notification-service.service';
import { NotificationCustomComponent } from '../../../../features/notification-custom/notification-custom.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main.html',
  styleUrls: ['./main.css'],
  imports: [
    NgApexchartsModule,
    CommonModule,
    MenuComponent,
    RouterOutlet,
    ThemeToggleComponent,
    BreadcrumbComponent,
    NotificationCustomComponent,
    SidebarComponent
  ]
})
export class MainLayoutComponent implements OnInit {
  constructor(
    private authService: AuthService,
    public theme: ThemeService,
    private settingsService: SettingsService,
    private langService: TranslationService,
    private notificationService: NotificationServiceService
  ) {}

  avatarUrl: string = 'assets/images/avatar2.jpg';
  notificationsCount: number = 3;
  open = false;
  selectedLang: string = 'fa';
  role: string | null = null;

  isSidebarOpen = signal(typeof window !== 'undefined' ? window.innerWidth >= 768 : true);
  isMenuOpen: boolean = false;
  username: string = '';

  ngOnInit(): void {
    this.decodeUsername();
    this.role = this.authService.getRole();
    this.settingsService.avatar$.subscribe(url => {
      if (url) {
        this.avatarUrl = url;
      }
    });
    const savedLang = localStorage.getItem('lang') || 'fa';
    this.selectedLang = savedLang;
    this.applyDirection(savedLang);
    this.langService.load(savedLang).subscribe();
  }

  toggleSidebar() {
    this.isSidebarOpen.set(!this.isSidebarOpen());
  }

  toggleMenu() {
    this.open = false;
    this.isMenuOpen = !this.isMenuOpen;
  }

  decodeUsername() {
    const token = localStorage.getItem('accessToken');
    const decoded = decodeToken(token);
    this.username = decoded?.username || 'کاربر';
  }

  changeLang(event: Event) {
    const selectElement = event.target as HTMLSelectElement | null;
    if (!selectElement) return;
    const lang = selectElement.value;
    this.selectedLang = lang;
    this.applyDirection(lang);
    this.langService.load(lang).subscribe();
  }

  private applyDirection(lang: string) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }

  toggleDropdown() {
    this.isMenuOpen = false;
    this.open = !this.open;
  }
}
