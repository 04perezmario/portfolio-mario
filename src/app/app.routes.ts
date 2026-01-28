import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { 
    path: '', 
    component: HomeComponent,
    title: 'Mario Pérez - Ingeniero Informático | Data Scientist' 
  },
  { 
    path: 'about', 
    component: AboutComponent,
    title: 'Sobre mí - Mario Pérez' 
  },
  { 
    path: 'projects', 
    component: ProjectsComponent,
    title: 'Proyectos - Mario Pérez' 
  },
  { 
    path: 'contact', 
    component: ContactComponent,
    title: 'Contacto - Mario Pérez' 
  },
  { 
    path: '**', 
    redirectTo: '' 
  }
];