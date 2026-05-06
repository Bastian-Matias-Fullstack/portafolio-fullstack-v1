import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeroComponent } from './components/hero/hero.component';
import { ServicesComponent } from './components/Services/services.component';
import { TechStackComponent } from './components/tech-stack/tech-stack.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,      // ← siempre recomendado para *ngIf, *ngFor, etc
    HeroComponent,     // hero del top
    ServicesComponent,  // ← AQUÍ RESUELVES TU ERROR
    TechStackComponent, // 👈 importa el componente de tech stack
    ProjectsComponent,
    AboutComponent,
    ExperienceComponent,
    ContactComponent  

  ],
  templateUrl: './home.component.html'
})
export class HomeComponent {}
