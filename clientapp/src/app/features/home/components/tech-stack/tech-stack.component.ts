import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-stack',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tech-stack.component.html',
  styleUrls: ['./tech-stack.component.css']
})
export class TechStackComponent {

  backendSkills = [
    'ASP.NET Core 6/7/8',
    'C#',
    'Entity Framework Core',
    'REST APIs',
    'Minimal APIs',
    'LINQ',
    'JWT Security'
  ];

  frontendSkills = [
    'Angular 17+ (Standalone Components)',
    'RxJS',
    'HTML5 / CSS3',
    'TypeScript',
    'Tailwind / Bootstrap',
  ];

  architectureSkills = [
    'Clean Architecture',
    'SOLID Principles',
    'CQRS (medio)',
    'DDD (básico/intermedio)',
    'Inyección de dependencias'
  ];

  databaseSkills = [
    'SQL Server',
    'Stored Procedures',
    'Query Optimization',
    'SSIS (ETL)',
    'Oracle PL/SQL (exposición real)'
  ];

  devOpsSkills = [
    'Git / GitHub',
    'GitHub Actions CI/CD',
    'Swagger / Postman',
    'Docker (nivel inicial)',
    'Azure App Services (básico)'
  ];

  methodologySkills = [
    'Scrum',
    'User Stories',
    'Pull Requests',
    'Revisiones técnicas'
  ];
}
