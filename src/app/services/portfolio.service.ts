import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  
  getEducation(): any[] {
    return [
      {
        institution: 'Universitat Oberta de Catalunya (UOC)',
        degree: 'Grado en Ingeniería Informática (En curso)',
        period: '2025 - Presente',
        description: 'Actualmente cursando el grado con especialización en desarrollo de software y inteligencia artificial.'
      },
      {
        institution: 'Institut La Ferreria',
        degree: 'Grado Superior en Desarrollo de Aplicaciones Web',
        period: '2023 - 2025',
        description: 'Formación completa en desarrollo web full-stack: HTML5, CSS3, JavaScript, TypeScript, Angular, React, PHP, Laravel, bases de datos SQL y NoSQL.'
      },
      {
        institution: 'Institut Germans Trias i Pujol',
        degree: 'Técnico en Bioinformática',
        period: '2025',
        description: 'Especialización en análisis de datos biomédicos y herramientas bioinformáticas.'
      }
    ];
  }

  getExperience(): any[] {
    return [
      {
        position: 'Data Scientist & Analista de Datos',
        company: 'Institut Germans Trias i Pujol',
        period: '2025',
        description: 'Prácticas formativas en análisis de datos biomédicos. Desarrollo de scripts en Python para procesamiento de datos, creación de visualizaciones y apoyo en investigación científica.',
        technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter Notebook', 'SQL'],
        logo: 'trias-logo'
      },
      {
        position: 'Desarrollador Web - Proyectos Formativos',
        company: 'Institut La Ferreria',
        period: '2023 - 2025',
        description: 'Desarrollo de múltiples proyectos web durante mi formación: aplicaciones e-commerce, plataformas de gestión, APIs RESTful y aplicaciones con bases de datos relacionales y no relacionales.',
        technologies: ['JavaScript', 'TypeScript', 'Angular', 'React', 'PHP', 'Laravel', 'Node.js', 'MySQL', 'MongoDB', 'HTML5', 'CSS3'],
        logo: 'ferreria-logo'
      },
      {
        position: 'Freelance - Proyectos Personales',
        company: 'Autónomo',
        period: '2021 - Presente',
        description: 'Desarrollo de aplicaciones web personales y pequeños proyectos para clientes. Creación de portfolios, landing pages y aplicaciones web interactivas.',
        technologies: ['Angular', 'TypeScript', 'Firebase', 'Git', 'GitHub', 'Bootstrap', 'Sass'],
        logo: 'freelance-logo'
      }
    ];
  }

  getProjects(): any[] {
    return [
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
  }

  getSkills() {
    return [
      { name: 'HTML5/CSS3', level: 95, category: 'frontend' },
      { name: 'JavaScript', level: 90, category: 'frontend' },
      { name: 'TypeScript', level: 85, category: 'frontend' },
      { name: 'Angular', level: 88, category: 'frontend' },
      { name: 'React', level: 80, category: 'frontend' },
      { name: 'PHP', level: 85, category: 'backend' },
      { name: 'Laravel', level: 82, category: 'backend' },
      { name: 'Node.js', level: 78, category: 'backend' },
      { name: 'Python', level: 85, category: 'data-science' },
      { name: 'Pandas/NumPy', level: 80, category: 'data-science' },
      { name: 'MySQL', level: 88, category: 'database' },
      { name: 'MongoDB', level: 75, category: 'database' },
      { name: 'Git/GitHub', level: 90, category: 'tools' },
      { name: 'Docker', level: 70, category: 'tools' }
    ];
  }
}