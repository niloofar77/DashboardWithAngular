import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  imports: [CommonModule, RouterLink],
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  @Input() isOpen: boolean = false;
  @Input() username: string = 'کاربر';
  @Input() role: string | null = null;
  @Output() toggleMenuEvent = new EventEmitter<void>();

  constructor(private authService: AuthService) {}

  toggleMenu() {
    this.toggleMenuEvent.emit();
  }

  logout() {
    this.toggleMenuEvent.emit();
    this.authService.logout();
  }
}
