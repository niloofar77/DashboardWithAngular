import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TranslatePipe } from '../../layouts/main/service/translate';
import { AuthService } from '../../../features/auth/services/auth.service';
import { CommonModule } from '@angular/common';
import { SidebarService } from './service/sidebarService';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [TranslatePipe, CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  constructor(private authService: AuthService, private sideBarService: SidebarService) {}
  selectedItem: string = 'home';

  ngOnInit(): void {
    this.sideBarService.selectedItem$.subscribe(item => {
      this.selectedItem = item;
    });
  }

  @Input() isSidebarOpen: boolean = true;
  @Input() username: string = 'کاربر';
  @Input() avatarUrl: string = 'assets/images/avatar2.jpg';
  @Input() role: string | null = null;
  @Output() toggleSidebarEvent = new EventEmitter<void>();

  logoOut() {
    this.authService.logout();
  }

  toggleSidebar() {
    this.toggleSidebarEvent.emit();
  }

  selectItem(item: string) {
    this.sideBarService.setSelectedItem(item);
    if (window.innerWidth < 768 && this.isSidebarOpen) {
      this.toggleSidebarEvent.emit();
    }
  }
}
