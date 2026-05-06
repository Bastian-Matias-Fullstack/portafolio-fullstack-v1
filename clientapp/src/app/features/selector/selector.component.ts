import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-selector',
  standalone: true,
  templateUrl: './selector.component.html',
  styleUrls: ['./selector.component.css']
})
export class HomeSelectorComponent implements OnInit, OnDestroy {

  constructor(private router: Router) { }

  particlesActive = true; // Por si luego quieres activar/desactivar partículas

  ngOnInit(): void {
    setTimeout(() => {
      const hero = document.querySelector('.selector-hero');
      hero?.classList.remove('reveal-init');
      hero?.classList.add('reveal-ready');
    }, 80);
  }

  ngOnDestroy(): void {
    // Limpieza de listeners / timers si usas
  }

  go(path: string): void {
    this.router.navigate([path]);
  }
}
