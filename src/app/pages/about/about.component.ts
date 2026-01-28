import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.scss']
})
export class AboutComponent implements OnInit {
  education: any[] = [];
  experience: any[] = [];
  skills: any[] = [];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.education = this.portfolioService.getEducation();
    this.experience = this.portfolioService.getExperience();
    this.skills = this.portfolioService.getSkills();
  }

  getSkillsByCategory(category: string) {
    return this.skills.filter(skill => skill.category === category);
  }

  getCategoryName(category: string): string {
    const categoryNames: { [key: string]: string } = {
      'frontend': 'Frontend',
      'backend': 'Backend',
      'database': 'Bases de Datos',
      'data-science': 'Data Science',
      'tools': 'Herramientas'
    };
    return categoryNames[category] || category;
  }
}