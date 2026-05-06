import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {

  services = [
    {
      title: 'APIs & Arquitectura Limpia',
      icon: '💻',
      description:
        'Diseño y desarrollo de APIs escalables con .NET, autenticación JWT, principios SOLID y arquitectura desacoplada.'
    },
    {
      title: 'Frontend Angular Profesional',
      icon: '🧩',
      description:
        'SPAs modernas, modulares y rápidas con Angular + buenas prácticas, diseño limpio y mantenible.'
    },
    {
      title: 'Sistemas Empresariales',
      icon: '🏢',
      description:
        'Construcción de módulos completos: administración, reportes, dashboards, seguridad y procesos de datos.'
    }
  ];

}
