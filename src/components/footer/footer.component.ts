import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <div class="footer-brand">
              <img src="assets/images/img1.png" alt="Mario Pérez" class="footer-logo">
              <span class="logo-text">Mario Pérez</span>
            </div>
            <p class="footer-description">
              Estudiante Ingeniería Informática especializado en desarrollo web y data science. 
              Creando soluciones innovadoras para el mundo digital.
            </p>
            <div class="social-links">
              <a href="https://www.linkedin.com/in/mario-pérez-a4502927b" class="social-link" aria-label="LinkedIn" target="_blank">
                <i class="fab fa-linkedin"></i>
              </a>
              <a href="https://github.com/04perezmario44" class="social-link" aria-label="GitHub" target="_blank">
                <i class="fab fa-github"></i>
              </a>
              <a href="https://www.instagram.com/mario.przzz" class="social-link" aria-label="Instagram" target="_blank">
                <i class="fab fa-instagram"></i>
              </a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Enlaces rápidos</h4>
            <div class="footer-links">
              <a routerLink="/" class="footer-link">Inicio</a>
              <a routerLink="/about" class="footer-link">Sobre mí</a>
              <a routerLink="/projects" class="footer-link">Proyectos</a>
              <a routerLink="/contact" class="footer-link">Contacto</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Servicios</h4>
            <div class="footer-links">
              <a routerLink="/projects" class="footer-link">Desarrollo Web</a>
              <a routerLink="/projects" class="footer-link">Data Science</a>
              <a routerLink="/contact" class="footer-link">Consultoría</a>
              <a routerLink="/contact" class="footer-link">Mentoría</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Contacto</h4>
            <div class="contact-info">
              <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <a href="mailto:04perezmario@gmail.com" class="contact-link">04perezmario&#64;gmail.com</a>
              </div>
              <div class="contact-item">
                <i class="fas fa-phone"></i>
                <a href="tel:+34685278421" class="contact-link">+34 685 27 84 21</a>
              </div>
              <div class="contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>Barcelona, España</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="footer-bottom">
          <div class="footer-divider"></div>
          <div class="footer-copyright">
            <p>&copy; {{ currentYear }} Mario Pérez Gómez. Todos los derechos reservados.</p>
            <p>Hecho con Angular</p>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, var(--dark-color), #111827);
      color: var(--white);
      padding: 4rem 0 1rem;
      margin-top: 4rem;
    }
    
    .footer-content {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1.5fr;
      gap: 3rem;
      margin-bottom: 3rem;
      
      @media (max-width: 1024px) {
        grid-template-columns: 1fr 1fr;
      }
      
      @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
    
    .footer-section h4 {
      color: var(--white);
      margin-bottom: 1.5rem;
      font-size: 1.2rem;
      font-weight: 600;
    }
    
    .footer-brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1rem;
      font-size: 1.5rem;
      font-weight: 700;
    }
    
    .footer-logo {
      width: 35px;
      height: 35px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid var(--primary-color);
    }
    
    .footer-description {
      color: var(--light-gray);
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }
    
    .social-links {
      display: flex;
      gap: 1rem;
    }
    
    .social-link {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 45px;
      height: 45px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      color: var(--white);
      text-decoration: none;
      transition: all 0.3s ease;
      
      &:hover {
        background: var(--primary-color);
        transform: translateY(-2px);
      }
      
      i {
        font-size: 1.2rem;
      }
    }
    
    .footer-links {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    
    .footer-link {
      color: var(--light-gray);
      text-decoration: none;
      transition: color 0.3s ease;
      
      &:hover {
        color: var(--primary-color);
      }
    }
    
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .contact-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: var(--light-gray);
      
      i {
        color: var(--primary-color);
        width: 20px;
      }
    }
    
    .contact-link {
      color: var(--light-gray);
      text-decoration: none;
      transition: color 0.3s ease;
      
      &:hover {
        color: var(--primary-color);
      }
    }
    
    .footer-divider {
      height: 1px;
      background: rgba(255, 255, 255, 0.1);
      margin: 2rem 0;
    }
    
    .footer-bottom {
      text-align: center;
    }
    
    .footer-copyright {
      color: var(--light-gray);
      font-size: 0.9rem;
      
      p {
        margin-bottom: 0.5rem;
        
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}