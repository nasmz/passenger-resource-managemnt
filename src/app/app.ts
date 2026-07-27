import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingSpinnerComponent } from './component/partial/loading-spinner/loading-spinner.component';
import { NavbarPageComponent } from './component/partial/navbar-page/navbar-page.component';
import { SidebarPageComponent } from './component/partial/sidebar-page/sidebar-page.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    LoadingSpinnerComponent,
    NavbarPageComponent,
    SidebarPageComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('passenger-resource-managemnt');
}
