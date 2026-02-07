import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common'; // ✅ REQUIRED
import { SERVICES } from '../../data/services.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,        // ✅ enables *ngFor, *ngIf
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  services = SERVICES;
}
