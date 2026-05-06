import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {

  experiences = [

    {
      role: 'Fullstack .NET Developer',
      place: 'Freelance / Proyectos para clientes',
      period: '2024 - Actualidad',
      description:
        'Desarrollo de soluciones a medida utilizando .NET 7/8 y Angular 17+, con enfoque en arquitectura limpia, seguridad, módulos reutilizables y rendimiento.',
      achievements: [
        'Diseño e implementación de APIs REST seguras con autenticación JWT y manejo de roles.',
        'Construcción de frontends personalizados en Angular con componentes modulares y UI moderna.',
        'Optimización de consultas SQL y creación de procedimientos almacenados para acelerar procesos empresariales.',
        'Automatización de despliegues usando GitHub Actions y contenedores Docker.',
        'Levantamiento de requerimientos y documentación técnica para clientes no técnicos.'
      ],
      stack: ['.NET 7/8', 'C#', 'Angular 17', 'SQL Server', 'Clean Architecture', 'JWT', 'Docker', 'GitHub Actions']
    },

    {
      role: 'Analista Desarrollador / Soporte TI',
      place: 'AFP Provida',
      period: '2021 - 2023',
      description:
        'Participación en procesos internos y soporte técnico avanzado, realizando tareas de análisis, automatizaciones, auditoría de datos y soporte a sistemas empresariales.',
      achievements: [
        'Mantenimiento y revisión de datos sensibles para sistemas internos de AFP.',
        'Desarrollo de scripts SQL y validaciones para respaldar procesos de RRHH y finanzas.',
        'Optimización de flujos internos reduciendo tiempos de revisión manual.',
        'Trabajo directo con equipos TI y áreas críticas bajo estándares de seguridad.'
      ],
      stack: ['SQL Server', 'SSIS', 'Análisis de Datos', 'Procesos Internos', 'Auditoría']
    },

    {
      role: 'Analista de Datos / Auditor Interno',
      place: 'Citibank (CityBank)',
      period: '2019 - 2021',
      description:
        'Auditorías internas, cruce de información, validación de procesos bancarios y revisión de datos de alto impacto operacional.',
      achievements: [
        'Análisis de procesos bancarios internos detectando inconsistencias y riesgos operativos.',
        'Construcción de reportes técnicos basados en SQL para áreas críticas.',
        'Automatización parcial de procesos repetitivos, reduciendo errores humanos.',
        'Documentación técnica para cumplimiento regulatorio.'
      ],
      stack: ['SQL', 'Excel Avanzado', 'Procesos Financieros', 'Reportes Técnicos']
    },

    {
      role: 'Desarrollador .NET (Formación Intensiva)',
      place: 'Proyectos Personales',
      period: '2020 - Actualidad',
      description:
        'Desarrollo autodidacta y estructurado de aplicaciones .NET y Angular, enfocadas en aprender arquitectura limpia, buenas prácticas, seguridad y patrones de diseño.',
      achievements: [
        'Construcción de múltiples APIs REST completas con .NET 6/7/8.',
        'Implementación de Clean Architecture, SOLID y patrones Repository / CQRS.',
        'Integración con bases de datos SQL Server y Oracle mediante EF Core y Dapper.',
        'Creación de frontends SPA en Angular con rutas, lazy loading y estados avanzados.'
      ],
      stack: ['.NET', 'Angular', 'SOLID', 'Clean Architecture', 'EF Core', 'Oracle PL/SQL']
    }
  ];

}
