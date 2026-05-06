import {
  Component,
  EventEmitter,
  Output,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  HostListener
} from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { RouterModule, Router } from '@angular/router';

type TipoAyuda = 'express' | 'empresa' | 'tecnico' | 'duda' | '';
type Situacion =
  | 'arreglo'
  | 'integracion'
  | 'landing'
  | 'panel'
  | 'alcance'
  | 'referencia'
  | '';
type Prioridad = 'rapido' | 'alcance' | 'validar' | '';

@Component({
  selector: 'app-modal-guia-inteligente',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './modal-guia-inteligente.component.html',
  styleUrls: ['./modal-guia-inteligente.component.css']
})
export class ModalGuiaInteligenteComponent
  implements AfterViewInit, AfterViewChecked, OnDestroy {

  @Output() cerrar = new EventEmitter<void>();

  paso = 1;

  respuestas: {
    tipo: TipoAyuda;
    situacion: Situacion;
    prioridad: Prioridad;
  } = {
    tipo: '',
    situacion: '',
    prioridad: ''
  };

private typingDone = false;
private closing = false;

private originalBodyOverflow = '';
private originalBodyPosition = '';
private originalBodyTop = '';
private originalBodyWidth = '';
private lockedScrollY = 0;

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.lockBodyScroll();
  const isMobile = window.innerWidth <= 768;

  gsap.from('.modal-contenido', {
    opacity: 0,
    scale: isMobile ? 0.96 : 0.75,
    y: isMobile ? 0 : 0,
    rotateY: isMobile ? 0 : 25,
    duration: isMobile ? 0.34 : 0.55,
    ease: isMobile ? 'power2.out' : 'back.out(1.7)'
  });
  }

  ngAfterViewChecked(): void {
    if (this.paso === 4 && !this.typingDone) {
      const el = document.querySelector('.resultado .texto-resultado');
      if (el) {
        this.typingDone = true;
        this.typingEffect(el as HTMLElement);
      }
    }
  }

  ngOnDestroy(): void {
this.unlockBodyScroll(); 
 }

  get pasoTexto(): string {
    switch (this.paso) {
      case 1:
        return 'Paso 1 de 3';
      case 2:
        return 'Paso 2 de 3';
      case 3:
        return 'Paso 3 de 3';
      default:
        return 'Resultado';
    }
  }

  get puedeVolver(): boolean {
    return this.paso > 1;
  }

  get recomendacion(): 'express' | 'empresas' | 'tecnico' {
    const { tipo, situacion, prioridad } = this.respuestas;

    if (tipo === 'tecnico') return 'tecnico';
    if (tipo === 'empresa') return 'empresas';
    if (tipo === 'express') return 'express';

    if (situacion === 'referencia') return 'tecnico';
    if (prioridad === 'validar') return 'tecnico';

    if (situacion === 'alcance') return 'empresas';
    if (prioridad === 'alcance') return 'empresas';

    if (
      situacion === 'arreglo' ||
      situacion === 'integracion' ||
      situacion === 'landing' ||
      situacion === 'panel'
    ) {
      return 'express';
    }

    return 'express';
  }

  seleccionar(campo: 'tipo' | 'situacion' | 'prioridad', valor: string): void {
    this.typingDone = false;

    if (campo === 'tipo') {
      this.respuestas.tipo = valor as TipoAyuda;
      this.respuestas.situacion = '';
      this.respuestas.prioridad = '';

      if (valor === 'duda') {
        this.paso = 2;
        return;
      }

      this.paso = 4;
      return;
    }

    if (campo === 'situacion') {
      this.respuestas.situacion = valor as Situacion;
      this.respuestas.prioridad = '';

      if (
        valor === 'arreglo' ||
        valor === 'integracion' ||
        valor === 'landing' ||
        valor === 'referencia'
      ) {
        this.paso = 4;
        return;
      }

      this.paso = 3;
      return;
    }

    if (campo === 'prioridad') {
      this.respuestas.prioridad = valor as Prioridad;
      this.paso = 4;
    }
  }

  volver(): void {
    this.typingDone = false;

    if (this.paso === 2) {
      this.paso = 1;
      this.respuestas.situacion = '';
      this.respuestas.prioridad = '';
      return;
    }

    if (this.paso === 3) {
      this.paso = 2;
      this.respuestas.prioridad = '';
      return;
    }

    if (this.paso === 4) {
      if (this.respuestas.tipo === 'duda') {
        if (this.respuestas.prioridad) {
          this.paso = 3;
          return;
        }

        if (this.respuestas.situacion) {
          this.paso = 2;
          return;
        }
      }

      this.paso = 1;
      return;
    }
  }

  typingEffect(el: HTMLElement): void {
    const texto = el.textContent?.replace(/\s+/g, ' ').trim() ?? '';

    el.textContent = '';
    let i = 0;

    const escribir = () => {
      if (i < texto.length) {
        el.textContent += texto.charAt(i);
        i++;
        requestAnimationFrame(escribir);
      }
    };

    escribir();
  }

  private lockBodyScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const body = document.body;

  this.lockedScrollY =
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;

  this.originalBodyOverflow = body.style.overflow;
  this.originalBodyPosition = body.style.position;
  this.originalBodyTop = body.style.top;
  this.originalBodyWidth = body.style.width;

  body.style.overflow = 'hidden';
  body.style.position = 'fixed';
  body.style.top = `-${this.lockedScrollY}px`;
  body.style.width = '100%';
}

private unlockBodyScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const body = document.body;

  body.style.overflow = this.originalBodyOverflow;
  body.style.position = this.originalBodyPosition;
  body.style.top = this.originalBodyTop;
  body.style.width = this.originalBodyWidth;

  window.scrollTo(0, this.lockedScrollY);
}

  cerrarModal(): void {
    if (this.closing) return;
    this.closing = true;

    gsap.to('.modal-contenido', {
      opacity: 0,
      scale: 0.7,
      rotateY: -20,
      duration: 0.4,
      ease: 'power3.in',
      onComplete: () => {
      this.unlockBodyScroll();
      this.cerrar.emit();
      }
    });
  }

navegarYcerrar(ruta: string, queryParams?: Record<string, string>): void {
  this.cerrarModal();

  setTimeout(() => {
    const extras = queryParams ? { queryParams } : {};
    this.router.navigate([ruta], extras);
  },480);
}

  @HostListener('document:keydown.escape')
  handleKeydown(): void {
    this.cerrarModal();
  }
}