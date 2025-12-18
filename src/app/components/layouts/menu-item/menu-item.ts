import {Component, input, signal} from '@angular/core';
import {MatListModule} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import {RouterModule} from '@angular/router';
import {MenuItem} from '../../../types/menu-item';

@Component({
  selector: 'app-menu-item',
  imports: [
    RouterModule, MatIconModule, MatListModule
  ],
  templateUrl: './menu-item.html',
  styleUrl: './menu-item.scss'
})
export class MenuItemComponent {

  item = input.required<MenuItem>();
  sideNavCollapsed = input<boolean>(false);

  subMenuOpen = signal(false);

  toggleSubMenu() {
    if (!this.item().subItems) {
      return;
    }
    this.subMenuOpen.set(!this.subMenuOpen());
  }

}
