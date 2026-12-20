import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      type="button"
      (click)="toggleTheme()"
      [attr.aria-label]="isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تیره'"
      [attr.title]="isDark ? 'حالت روشن' : 'حالت تیره'"
      class="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-border-brand)] hover:bg-[var(--color-surface)] transition-all duration-200 cursor-pointer"
    >
      <!-- Phosphor MoonStars Duotone (Light mode) -->
      <svg
        *ngIf="!isDark"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        class="w-4.5 h-4.5"
        aria-hidden="true"
      >
        <path
          d="M210.7 152.3A92 92 0 0 1 103.7 45.3a92 92 0 1 0 107 107Z"
          fill="currentColor"
          fill-opacity="0.18"
          stroke="currentColor"
          stroke-width="16"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <line x1="208" y1="36" x2="208" y2="68" stroke="currentColor" stroke-width="16" stroke-linecap="round" />
        <line x1="192" y1="52" x2="224" y2="52" stroke="currentColor" stroke-width="16" stroke-linecap="round" />
        <line x1="160" y1="84" x2="160" y2="108" stroke="currentColor" stroke-width="16" stroke-linecap="round" />
        <line x1="148" y1="96" x2="172" y2="96" stroke="currentColor" stroke-width="16" stroke-linecap="round" />
      </svg>

      <!-- Phosphor SunDim Duotone (Dark mode) -->
      <svg
        *ngIf="isDark"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        class="w-4.5 h-4.5 text-[var(--color-accent)]"
        aria-hidden="true"
      >
        <circle cx="128" cy="128" r="56" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="16" />
        <circle cx="128" cy="36" r="10" fill="currentColor" />
        <circle cx="128" cy="220" r="10" fill="currentColor" />
        <circle cx="36" cy="128" r="10" fill="currentColor" />
        <circle cx="220" cy="128" r="10" fill="currentColor" />
        <circle cx="63" cy="63" r="10" fill="currentColor" />
        <circle cx="193" cy="193" r="10" fill="currentColor" />
        <circle cx="193" cy="63" r="10" fill="currentColor" />
        <circle cx="63" cy="193" r="10" fill="currentColor" />
      </svg>
    </button>
  `,
})
export class ThemeToggleComponent {
  isDark = false;

  constructor(private themeService: ThemeService) {
    this.isDark = this.themeService.isDarkMode();
  }

  toggleTheme() {
    this.isDark = this.themeService.toggleTheme();
  }
}
