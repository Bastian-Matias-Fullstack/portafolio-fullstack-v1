import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnInit,
  OnDestroy,
  ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { SafeResourceUrl } from '@angular/platform-browser';
import { TecnicoModule } from '../models/tecnico-module.model';
import { gsap } from 'gsap';
import { LegalappWarmupService } from '../../../core/services/legalapp-warmup.service';

@Component({
  selector: 'app-modal-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-demo.component.html',
  styleUrls: ['./modal-demo.component.css'],
})
export class ModalDemoComponent implements OnInit, OnDestroy {

  @Input() modulo!: TecnicoModule;
  @Output() cerrar = new EventEmitter<void>();

  cargando = true;
  preparando = true;
  iframeSrc: SafeResourceUrl | null = null;

  mensajeCarga = 'Preparando demo real...';
  detalleCarga = 'Iniciando backend y base de datos para que la primera carga se sienta lo mejor posible.';

  animacion!: gsap.core.Timeline;
  private softGateTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private el: ElementRef,
    private legalappWarmupService: LegalappWarmupService
  ) {}

  ngOnInit(): void {
    this.iniciarAnimacionEntrada();
    void this.prepararDemo();
  }

  ngOnDestroy(): void {
    this.limpiarAnimaciones();

    if (this.softGateTimer) {
      clearTimeout(this.softGateTimer);
      this.softGateTimer = null;
    }
  }

  iniciarAnimacionEntrada() {
    this.animacion = gsap.timeline();

    this.animacion
      .from(this.el.nativeElement.querySelector('.modal-overlay'), {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out'
      })
      .from(this.el.nativeElement.querySelector('.modal-contenido'), {
        y: 24,
        duration: 0.35,
        ease: 'power3.out'
      }, '-=0.1');
  }

  cerrarModal() {
    gsap.timeline()
      .to(this.el.nativeElement.querySelector('.modal-contenido'), {
        y: 60,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in'
      })
      .to(this.el.nativeElement.querySelector('.modal-overlay'), {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => this.cerrar.emit()
      }, '-=0.1');
  }

  copyToClipboard(text: string | undefined) {
    if (!text || typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(text);
  }

  async prepararDemo(): Promise<void> {
    this.preparando = true;
    this.cargando = true;
    this.iframeSrc = null;

    const warmupPromise = this.legalappWarmupService.warmupVisible(true);

    const resultado = await Promise.race([
      warmupPromise.then(ok => ({ tipo: 'warmup' as const, ok })),
      new Promise<{ tipo: 'soft-timeout'; ok: false }>(resolve => {
        this.softGateTimer = setTimeout(() => resolve({ tipo: 'soft-timeout', ok: false }), 4200);
      })
    ]);

    if (this.softGateTimer) {
      clearTimeout(this.softGateTimer);
      this.softGateTimer = null;
    }

    if (resultado.tipo === 'warmup' && resultado.ok) {
      this.mensajeCarga = 'Cargando demo...';
      this.detalleCarga = 'El entorno ya respondió. Abriendo la interfaz segura.';
    } else {
      this.mensajeCarga = 'Preparando demo real...';
      this.detalleCarga = 'La primera carga puede tardar un poco mientras despiertan el backend y la base de datos.';
    }

    this.iframeSrc = this.modulo.demoUrl;
  }

  iframeCargado() {
    setTimeout(() => {
      this.cargando = false;
      this.preparando = false;
    }, 350);
  }

  limpiarAnimaciones() {
    if (this.animacion) {
      this.animacion.kill();
    }
  }
}