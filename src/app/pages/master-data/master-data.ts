import { Component, computed, signal } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import {
  Breadcrumb,
  BreadcrumbItem,
} from '../../components/shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-master-data',
  imports: [RouterModule, Breadcrumb],
  templateUrl: './master-data.html',
  styleUrl: './master-data.scss',
})
export class MasterData {
  currentRoute = signal<string>('');

  // Dynamic breadcrumb items
  breadcrumbItems = computed<BreadcrumbItem[]>(() => {
    const items: BreadcrumbItem[] = [
      { label: 'Master Data', route: '/master-data' },
    ];

    if (this.currentRoute()) {
      items.push({ label: this.currentRoute() });
    }

    return items;
  });

  constructor(private router: Router) {
    // Update breadcrumb based on current route
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateCurrentRoute();
      });

    // Set initial route
    this.updateCurrentRoute();
  }

  private updateCurrentRoute(): void {
    const urlSegments = this.router.url.split('/');
    const lastSegment = urlSegments[urlSegments.length - 1];
    if (lastSegment && lastSegment !== 'master-data') {
      this.currentRoute.set(this.formatRouteName(lastSegment));
    } else {
      this.currentRoute.set('');
    }
  }

  private formatRouteName(route: string): string {
    return route
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
