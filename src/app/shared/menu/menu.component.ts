import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  imports: [CommonModule, RouterLink],
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  readonly isOpen = input<boolean>(false);
  readonly username = input<string>('کاربر');
  readonly role = input<string | null>(null);
  readonly toggleMenuEvent = output<void>();

  constructor(private authService: AuthService) {}

  toggleMenu() {
    this.toggleMenuEvent.emit();
  }

  logout() {
    this.toggleMenuEvent.emit();
    this.authService.logout();
  }
}
