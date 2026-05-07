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
  cerrando = false;

  iframeSrc: SafeResourceUrl | null = null;

  mensajeCarga = 'Preparando demo real...';
  detalleCarga = 'Iniciando backend y base de datos para que la primera carga se sienta lo mejor posible.';

  animacion!: gsap.core.Timeline;
  private softGateTimer: ReturnType<typeof setTimeout> | null = null;

  private closeTimer: ReturnType<typeof setTimeout> | null = null;
private iframeLoadTimer: ReturnType<typeof setTimeout> | null = null;
private closeEmitted = false;
private destroyed = false;

  constructor(
    private el: ElementRef,
    private legalappWarmupService: LegalappWarmupService
  ) {}

  ngOnInit(): void {
    this.iniciarAnimacionEntrada();
    void this.prepararDemo();
  }

ngOnDestroy(): void {
  this.destroyed = true;
  this.clearTimers();
  this.limpiarAnimaciones();

  // Importante en Safari móvil: liberar iframe al desmontar.
  this.iframeSrc = null;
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
  if (this.cerrando || this.closeEmitted) return;

  this.cerrando = true;

  /*
    Fix clave:
    en Safari móvil el iframe puede seguir capturando foco/touch.
    Lo desmontamos apenas empieza el cierre, no al final de la animación.
  */
  this.iframeSrc = null;
  this.cargando = false;
  this.preparando = false;
  this.clearTimers();

  const contenido = this.el.nativeElement.querySelector('.modal-contenido');
  const overlay = this.el.nativeElement.querySelector('.modal-overlay');

  this.closeTimer = setTimeout(() => {
    this.emitCloseOnce();
  }, 360);

  if (!contenido || !overlay) {
    this.emitCloseOnce();
    return;
  }

  gsap.timeline({
    onComplete: () => this.emitCloseOnce()
  })
    .to(contenido, {
      y: 34,
      opacity: 0,
      duration: 0.16,
      ease: 'power2.in',
      overwrite: 'auto'
    })
    .to(overlay, {
      opacity: 0,
      duration: 0.12,
      ease: 'power2.in',
      overwrite: 'auto'
    }, '-=0.06');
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
    if (this.destroyed || this.cerrando) return;

    if (resultado.tipo === 'warmup' && resultado.ok) {
      this.mensajeCarga = 'Cargando demo...';
      this.detalleCarga = 'El entorno ya respondió. Abriendo la interfaz segura.';
    } else {
      this.mensajeCarga = 'Preparando demo real...';
      this.detalleCarga = 'La primera carga puede tardar un poco mientras despiertan el backend y la base de datos.';
    }
       
    if (this.destroyed || this.cerrando) return;


    this.iframeSrc = this.modulo.demoUrl;
  }

iframeCargado() {
  if (this.destroyed || this.cerrando) return;

  if (this.iframeLoadTimer) {
    clearTimeout(this.iframeLoadTimer);
  }

  this.iframeLoadTimer = setTimeout(() => {
    if (this.destroyed || this.cerrando) return;

    this.cargando = false;
    this.preparando = false;
  }, 350);
}
private emitCloseOnce(): void {
  if (this.closeEmitted) return;

  this.closeEmitted = true;
  this.clearTimers();
  this.cerrar.emit();
}

private clearTimers(): void {
  if (this.softGateTimer) {
    clearTimeout(this.softGateTimer);
    this.softGateTimer = null;
  }

  if (this.iframeLoadTimer) {
    clearTimeout(this.iframeLoadTimer);
    this.iframeLoadTimer = null;
  }

  if (this.closeTimer) {
    clearTimeout(this.closeTimer);
    this.closeTimer = null;
  }
}
  limpiarAnimaciones() {
    if (this.animacion) {
      this.animacion.kill();
    }
  }
}