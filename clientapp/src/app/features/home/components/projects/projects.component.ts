import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {

  projects = [
    {
      title: 'Sistema de Gestión Empresarial',
      description:
        'Aplicación fullstack que permite administrar usuarios, roles, reportes, autenticación con JWT, dashboards y módulos de negocio. Arquitectura limpia, APIs escalables y frontend modular.',
      image: 'assets/project-placeholder-1.jpg',
      stack: ['.NET 7', 'Angular 17', 'Clean Architecture', 'SQL Server'],
      demo: '#',
      code: '#'
    },
    {
      title: 'Portal de Reportes Automatizados',
      description:
        'Sistema que genera reportes dinámicos desde SQL Server, con filtros avanzados, exportación a Excel/PDF y API de alto rendimiento para grandes volúmenes de datos.',
      image: 'assets/project-placeholder-2.jpg',
      stack: ['.NET 8', 'Angular', 'EF Core', 'SSIS', 'Docker'],
      demo: '#',
      code: '#'
    },
    {
      title: 'Frontend SPA Profesional',
      description:
        'Single Page Application con Angular, UI limpia, componentes reutilizables, lazy loading y arquitectura escalable. Diseño moderno, animaciones suaves y rendimiento optimizado.',
      image: 'assets/project-placeholder-3.jpg',
      stack: ['Angular', 'RxJS', 'TypeScript', 'TailwindCSS'],
      demo: '#',
      code: '#'
    }
  ];

}
