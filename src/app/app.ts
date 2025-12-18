import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DefaultLayout} from './components/layouts/default-layout/default-layout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DefaultLayout],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('sikeci-apps');
}
