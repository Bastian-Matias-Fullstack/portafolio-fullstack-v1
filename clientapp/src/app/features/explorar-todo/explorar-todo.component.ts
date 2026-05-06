import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router , RouterModule } from '@angular/router';
import gsap from 'gsap';
import { ModalGuiaInteligenteComponent } from './modal-guia-inteligente/modal-guia-inteligente.component';


@Component({
  selector: 'app-explorar-todo',
  standalone: true,
  imports: [
  CommonModule,
  RouterModule,               
  ModalGuiaInteligenteComponent 
],

  templateUrl: './explorar-todo.component.html',
  styleUrls: ['./explorar-todo.component.css']
})
export class ExplorarTodoComponent implements AfterViewInit {
  modalAbierto = false;
  tarjetas!: NodeListOf<HTMLElement>;
  isTouchDevice = false;
  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.forceScrollToTop();
    this.tarjetas = document.querySelectorAll('.explorar-card');
this.isTouchDevice =
  window.matchMedia('(hover: none)').matches ||
  window.matchMedia('(pointer: coarse)').matches;
    // ANIMACIONES GSAP DE ENTRADA
    // ANIMACIONES GSAP DE ENTRADA
gsap.to('.explorar-topbar', {
  opacity: 1,
  y: 0,
  duration: 0.8,
  ease: 'power3.out'
});

gsap.to('.explorar-title', {
  opacity: 1,
  y: 0,
  duration: 1,
  ease: 'power3.out'
});

gsap.to('.explorar-subtitle', {
  opacity: 1,
  y: 0,
  duration: 1,
  delay: 0.2,
  ease: 'power3.out'
});

    gsap.to('.explorar-card', {
      opacity: 1,
      y: 0,
      duration: 1.1,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 0.4
    });

    gsap.to('.explorar-help', {
      opacity: 1, y: 0, duration: 1.2, delay: 0.8, ease: 'power3.out'
    });
  }

  go(path: string): void {
    this.router.navigate([path]);
  }
  goHome(): void {
  this.router.navigate(['/']);
}

  abrirAsistente(): void {
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }
  private forceScrollToTop(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const goTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  goTop();
  requestAnimationFrame(goTop);
  setTimeout(goTop, 90);
  setTimeout(goTop, 180);
}

  // =====================
  // EFECTOS DINÁMICOS 3D
  // =====================
onCardMouseMove(event: MouseEvent, index: number): void {
  if (this.isTouchDevice) return;

  const card = this.tarjetas[index];
  if (!card) return;

  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  card.style.setProperty('--x', `${x}px`);
  card.style.setProperty('--y', `${y}px`);
}

onCardEnter(index: number): void {
  if (this.isTouchDevice) return;

  this.tarjetas.forEach((t, i) => {
    if (i !== index) {
      t.classList.add('card-blur');
    }
  });
}

onCardLeave(index: number): void {
  this.tarjetas.forEach((t) => t.classList.remove('card-blur'));
}
}
