import { Component } from '@angular/core';
import {
  Breadcrumb,
  BreadcrumbItem,
} from '../../components/shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-about',
  imports: [Breadcrumb],
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  breadcrumbItems: BreadcrumbItem[] = [{ label: 'About', icon: 'info' }];
}
