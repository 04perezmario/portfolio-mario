import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  welcomeMessage = 'Hola, soy Mario Pérez Gómez';
  profession = 'Ingeniero Informático | Data Scientist | Desarrollador Web';
  
  stats = [
    { number: '3+', label: 'Años de experiencia' },
    { number: '50+', label: 'Proyectos completados' },
    { number: '15+', label: 'Tecnologías dominadas' },
    { number: '100%', label: 'Satisfacción del cliente' }
  ];

  skills = [
    {
      title: 'Desarrollo Web',
      icon: 'fas fa-code',
      items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Node.js']
    },
    {
      title: 'Data Science',
      icon: 'fas fa-chart-line',
      items: ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'Análisis de datos', 'Visualización']
    },
    {
      title: 'Bases de Datos',
      icon: 'fas fa-database',
      items: ['SQL', 'MongoDB', 'Firebase', 'PostgreSQL', 'MySQL', 'Redis']
    }
  ];
}