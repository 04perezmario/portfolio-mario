import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="container">
        <div class="nav-brand">
          <a routerLink="/" class="logo">
            <img src="assets/images/img1.png" alt="Mario Pérez" class="nav-logo">
            <span class="logo-text">Mario Pérez</span>
          </a>
        </div>
        
        <div class="nav-menu">
          <a 
            *ngFor="let link of links" 
            [routerLink]="link.path" 
            routerLinkActive="active"
            class="nav-link"
          >
            <i [class]="link.icon"></i>
            <span>{{ link.name }}</span>
          </a>
        </div>
        
        <div class="nav-actions">
          <a routerLink="/contact" class="btn btn-primary">
            <i class="fas fa-paper-plane"></i>
            <span>Contactar</span>
          </a>
        </div>
        
        <button class="mobile-menu-btn" (click)="toggleMenu()">
          <i class="fas fa-bars"></i>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      padding: 1rem 0;
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: var(--shadow-sm);
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    
    .nav-brand {
      display: flex;
      align-items: center;
    }
    
    .logo {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: var(--dark-color);
      font-weight: 700;
      font-size: 1.3rem;
      gap: 0.5rem;
      
      &:hover {
        color: var(--primary-color);
      }
    }
    
    .nav-logo {
      width: 35px;
      height: 35px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid var(--primary-color);
    }
    
    .logo-text {
      background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .nav-menu {
      display: flex;
      gap: 2rem;
      align-items: center;
      
      @media (max-width: 768px) {
        display: none;
      }
    }
    
    .nav-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: var(--dark-gray);
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: var(--border-radius);
      transition: all 0.3s ease;
      
      &:hover {
        color: var(--primary-color);
        background: rgba(99, 102, 241, 0.1);
      }
      
      &.active {
        color: var(--primary-color);
        background: rgba(99, 102, 241, 0.1);
      }
      
      i {
        font-size: 1.1rem;
      }
    }
    
    .nav-actions {
      @media (max-width: 768px) {
        display: none;
      }
    }
    
    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      font-size: 1.5rem;
      color: var(--dark-color);
      cursor: pointer;
      padding: 0.5rem;
      border-radius: var(--border-radius);
      
      @media (max-width: 768px) {
        display: block;
      }
      
      &:hover {
        background: var(--light-gray);
      }
    }
  `]
})
export class NavbarComponent {
  links = [
    { path: '/', name: 'Inicio', icon: 'fas fa-home' },
    { path: '/about', name: 'Sobre mí', icon: 'fas fa-user' },
    { path: '/projects', name: 'Proyectos', icon: 'fas fa-briefcase' },
    { path: '/contact', name: 'Contacto', icon: 'fas fa-envelope' }
  ];

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}