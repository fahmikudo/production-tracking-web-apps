import { Component, computed, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MenuItem } from '../../../types/menu-item';
import { MenuItemComponent } from '../menu-item/menu-item';

@Component({
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    MatListModule,
    MatIconModule,
    RouterModule,
    MenuItemComponent,
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  sideNavCollapsed = signal(false);

  @Input() set collapsed(value: boolean) {
    this.sideNavCollapsed.set(value);
  }

  menuItems = signal<MenuItem[]>([
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    {
      icon: 'book_5',
      label: 'Master Data',
      route: '/master-data',
      subItems: [
        { icon: 'category', label: 'Categories', route: '/categories' },
        { icon: 'space_dashboard', label: 'Products', route: '/products' },
      ],
    },
    {
      icon: 'precision_manufacturing',
      label: 'Production',
      route: '/production',
      subItems: [{ icon: 'view_kanban', label: 'Boards', route: '/boards' }],
    },
    { icon: 'info', label: 'About', route: '/about' },
  ]);

  profilePicSize = computed(() => (this.sideNavCollapsed() ? '28' : '48'));
}
