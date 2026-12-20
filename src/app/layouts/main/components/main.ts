import { Component, ElementRef, HostListener, OnInit, ViewChild, signal } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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

interface QuickNavItem {
  labelFa: string;
  labelEn: string;
  descFa: string;
  route: string;
}

interface LanguageOption {
  code: 'fa' | 'en' | 'ar' | 'de';
  short: string;
  label: string;
  dir: 'rtl' | 'ltr';
}

@Component({
  selector: 'app-main-layout',
  templateUrl: './main.html',
  styleUrls: ['./main.css'],
  imports: [
    NgApexchartsModule,
    CommonModule,
    FormsModule,
    MenuComponent,
    RouterOutlet,
    ThemeToggleComponent,
    BreadcrumbComponent,
    NotificationCustomComponent,
    SidebarComponent
  ]
})
export class MainLayoutComponent implements OnInit {
  @ViewChild('quickSearchInput') quickSearchInput?: ElementRef<HTMLInputElement>;

  constructor(
    private authService: AuthService,
    public theme: ThemeService,
    private settingsService: SettingsService,
    private langService: TranslationService,
    private notificationService: NotificationServiceService,
    private router: Router,
    private elementRef: ElementRef
  ) {}

  avatarUrl: string = 'assets/images/avatar2.jpg';
  notificationsCount: number = 3;
  open = false;
  isLangOpen = false;
  selectedLang: string = 'fa';
  role: string | null = null;

  isSidebarOpen = signal(typeof window !== 'undefined' ? window.innerWidth >= 768 : true);
  isMenuOpen: boolean = false;
  username: string = '';

  searchQuery: string = '';
  isSearchFocused: boolean = false;

  readonly languages: LanguageOption[] = [
    { code: 'fa', short: 'FA', label: 'فارسی', dir: 'rtl' },
    { code: 'en', short: 'EN', label: 'English', dir: 'ltr' },
    { code: 'ar', short: 'AR', label: 'العربية', dir: 'rtl' },
    { code: 'de', short: 'DE', label: 'Deutsch', dir: 'ltr' }
  ];

  readonly quickNavItems: QuickNavItem[] = [
    { labelFa: 'داشبورد و نمودارها', labelEn: 'Dashboard & Charts', descFa: 'نمای کلی شاخص‌ها و تحلیل‌ها', route: '/dashboard' },
    { labelFa: 'مدیریت کاربران', labelEn: 'Users Management', descFa: 'لیست، جستجو و مدیریت کاربران', route: '/users' },
    { labelFa: 'تنظیمات حساب', labelEn: 'Account Settings', descFa: 'ویرایش پروفایل و ترجیحات', route: '/settings' }
  ];

  get currentLanguage(): LanguageOption {
    return this.languages.find(l => l.code === this.selectedLang) || this.languages[0];
  }

  get filteredNavItems(): QuickNavItem[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return this.quickNavItems;
    return this.quickNavItems.filter(
      item =>
        item.labelFa.toLowerCase().includes(q) ||
        item.labelEn.toLowerCase().includes(q) ||
        item.descFa.toLowerCase().includes(q)
    );
  }

  ngOnInit(): void {
    this.decodeUsername();
    this.role = this.authService.getRole();
    this.settingsService.avatar$.subscribe(url => {
      if (url) {
        this.avatarUrl = url;
      }
    });
    const savedLang = localStorage.getItem('lang') || 'fa';
    this.selectedLang = this.languages.some(l => l.code === savedLang) ? savedLang : 'fa';
    this.applyDirection(this.selectedLang);
    this.langService.load(this.selectedLang).subscribe();
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.quickSearchInput?.nativeElement.focus();
      this.isSearchFocused = true;
    } else if (event.key === 'Escape') {
      this.open = false;
      this.isMenuOpen = false;
      this.isLangOpen = false;
      this.isSearchFocused = false;
      this.quickSearchInput?.nativeElement.blur();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (!target.closest('[data-header-popover]')) {
      this.open = false;
      this.isMenuOpen = false;
      this.isLangOpen = false;
    }
    if (!target.closest('[data-header-search]')) {
      this.isSearchFocused = false;
    }
  }

  toggleSidebar() {
    this.isSidebarOpen.set(!this.isSidebarOpen());
  }

  toggleMenu() {
    this.open = false;
    this.isLangOpen = false;
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleLangMenu() {
    this.open = false;
    this.isMenuOpen = false;
    this.isLangOpen = !this.isLangOpen;
  }

  decodeUsername() {
    const token = localStorage.getItem('accessToken');
    const decoded = decodeToken(token);
    this.username = decoded?.username || 'کاربر';
  }

  selectLanguage(lang: 'fa' | 'en' | 'ar' | 'de') {
    this.isLangOpen = false;
    if (this.selectedLang === lang) return;
    this.selectedLang = lang;
    this.applyDirection(lang);
    this.langService.load(lang).subscribe();
  }

  private applyDirection(lang: string) {
    const match = this.languages.find(l => l.code === lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = match ? match.dir : 'rtl';
  }

  toggleDropdown() {
    this.isMenuOpen = false;
    this.isLangOpen = false;
    this.open = !this.open;
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
    this.searchQuery = '';
    this.isSearchFocused = false;
    this.quickSearchInput?.nativeElement.blur();
  }
}
