import { Component } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-adminpage',
  imports: [
    SidebarComponent,
    HeaderComponent,
    RouterOutlet
  ],
  template: `
    <div class="flex h-screen overflow-hidden bg-gray-40">
      <app-sidebar></app-sidebar>
      
      <!-- Main Content -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <app-header></app-header>
        <div class="flex-1 overflow-y-auto p-6">
          <router-outlet></router-outlet>  <!-- This will render child components -->
        </div>
      </div>
    </div>
  `,
  styles: []

})
export class AdminpageComponent {

}
