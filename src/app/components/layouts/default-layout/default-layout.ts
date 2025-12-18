import { Component, computed, signal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-default-layout',
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatMenuModule,
    MatBadgeModule,
    Sidebar,
  ],
  templateUrl: './default-layout.html',
  styleUrl: './default-layout.scss',
})
export class DefaultLayout {
  collapsed = signal(false);
  notificationCount = signal(3); // Example notification count

  sideNavWidth = computed(() => (this.collapsed() ? '65px' : '280px'));

  onProfile() {
    console.log('Navigate to profile');
    // TODO: Implement navigation to profile page
  }

  onLogout() {
    console.log('Logout');
    // TODO: Implement logout logic
  }
}
