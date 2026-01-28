import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss']
})
export class ProjectsComponent implements OnInit {
  projects: any[] = [];
  featuredProjects: any[] = [];
  otherProjects: any[] = [];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.projects = [
      {
        id: 1,
        title: 'Gestor de Incidencias Full-Stack',
        description: 'Sistema completo de gestión de incidencias desarrollado con Angular (frontend) y Node.js (backend). Incluye control de accesos por roles (admin, técnico, usuario), dashboard con estadísticas, creación y seguimiento de incidencias, y gestión de usuarios.',
        technologies: ['Angular', 'Node.js', 'TypeScript', 'Express.js', 'JWT', 'REST API'],
        githubUrl: 'https://github.com/04perezmario/GESTOR-INCIDENCIAS-',
        featured: true
      },
      {
        id: 2,
        title: 'Análisis de Expresión Génica con Shiny',
        description: 'Aplicación Shiny para visualización y análisis de datos de RNA-seq. Desarrollada durante prácticas en el IGTP para facilitar la exploración de expresión génica, Volcano Plots y análisis GSEA sin necesidad de scripts complejos en R.',
        technologies: ['R', 'Shiny', 'Bioinformatics', 'RNA-seq', 'Data Visualization'],
        githubUrl: 'https://github.com/04perezmario/ANALISIS-EXPRESION-DE-GENES',
        featured: true
      },
      {
        id: 3,
        title: 'Videoclub Online con PHP',
        description: 'Plataforma web completa para gestión de videoclub desarrollada con PHP y Laragon. Sistema de usuarios con roles (admin/cliente), catálogo de películas, fechas de devolución, y base de datos relacional.',
        technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Laragon'],
        githubUrl: 'https://github.com/04perezmario/PHP-WEB-VIDEOCLUB.git',
        featured: false
      },
      {
        id: 4,
        title: 'Juego Arcade estilo Mario Bros',
        description: 'Juego arcade desarrollado con JavaScript vanilla, HTML5 y CSS. Incluye sprites personalizados, sistema de colisiones, y diseño de niveles al estilo clásico de plataformas.',
        technologies: ['JavaScript', 'HTML5', 'CSS3', 'Game Development', 'Sprites'],
        githubUrl: 'https://github.com/04perezmario/Juego-Arcade-HTML.git',
        featured: false
      }
    ];
    
    this.featuredProjects = this.projects.filter(project => project.featured);
    this.otherProjects = this.projects.filter(project => !project.featured);
  }
}