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

mostrarAvisoExtension = false;
avisoDemoCerrado = false;
private posibleBloqueoDemo = false;
mensajeCarga = 'Preparando demo real...';
detalleCarga = 'Iniciando backend y base de datos para que la primera carga se sienta lo mejor posible.';

private readonly demoDirectUrl = 'https://legalapp-demo.onrender.com/login.html';
private readonly iframeFallbackMs = 9500;

  animacion!: gsap.core.Timeline;
  private softGateTimer: ReturnType<typeof setTimeout> | null = null;

private closeTimer: ReturnType<typeof setTimeout> | null = null;
private iframeLoadTimer: ReturnType<typeof setTimeout> | null = null;
private iframeFallbackTimer: ReturnType<typeof setTimeout> | null = null;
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
  this.liberarFocoActivo();
}
iniciarAnimacionEntrada() {
  const overlay = this.el.nativeElement.querySelector('.modal-overlay');
  const contenido = this.el.nativeElement.querySelector('.modal-contenido');

  this.animacion = gsap.timeline();

  this.animacion
    .fromTo(
      overlay,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.24,
        ease: 'power2.out'
      }
    )
    .fromTo(
      contenido,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.24,
        ease: 'power2.out',
        clearProps: 'transform'
      },
      '-=0.08'
    );
}

cerrarModal() {
  if (this.cerrando || this.closeEmitted) return;

  this.cerrando = true;
  this.prepararSalidaInteractiva();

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
  opacity: 0,
  duration: 0.14,
  ease: 'power2.in',
  overwrite: 'auto',
  clearProps: 'transform'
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
  this.mostrarAvisoExtension = false;
  this.posibleBloqueoDemo = false;
  this.iframeSrc = null;

  const montarIframe = () => {
    if (this.destroyed || this.cerrando || this.iframeSrc) return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (this.destroyed || this.cerrando || this.iframeSrc) return;

        this.iframeSrc = this.modulo.demoUrl;
        this.iniciarAvisoExtensionSiNoCarga();
      });
    });
  };

  const warmupSeguro = this.legalappWarmupService
    .warmupVisible(true)
    .then(ok => ({ tipo: 'warmup' as const, ok }))
    .catch(() => ({ tipo: 'warmup-error' as const, ok: false }));

  const softTimeout = new Promise<{ tipo: 'soft-timeout'; ok: false }>(resolve => {
    this.softGateTimer = setTimeout(() => {
      resolve({ tipo: 'soft-timeout', ok: false });
    }, 4200);
  });

  const resultado = await Promise.race([
    warmupSeguro,
    softTimeout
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
  this.posibleBloqueoDemo = resultado.tipo === 'warmup-error';

  if (this.posibleBloqueoDemo) {
    this.mostrarAvisoExtension = true;
  }

  this.mensajeCarga = 'Abriendo demo...';
  this.detalleCarga = 'Si el navegador o una extensión bloquea la carga embebida, te mostraré una alternativa.';
}

  montarIframe();
}

iframeCargado() {
  if (this.destroyed || this.cerrando) return;

  if (this.iframeLoadTimer) {
    clearTimeout(this.iframeLoadTimer);
  }

  if (!this.posibleBloqueoDemo && this.iframeFallbackTimer) {
    clearTimeout(this.iframeFallbackTimer);
    this.iframeFallbackTimer = null;
  }

  this.iframeLoadTimer = setTimeout(() => {
    if (this.destroyed || this.cerrando) return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (this.destroyed || this.cerrando) return;

        this.cargando = false;
        this.preparando = false;

        if (!this.posibleBloqueoDemo) {
          this.mostrarAvisoExtension = false;
        }
      });
    });
  }, 900);
}

reintentarDemo(): void {
  if (this.destroyed || this.cerrando) return;

  this.mostrarAvisoExtension = false;
  this.cargando = true;
  this.preparando = true;
  this.iframeSrc = null;

  this.mensajeCarga = 'Reintentando demo...';
  this.detalleCarga = 'Volviendo a cargar la interfaz embebida.';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (this.destroyed || this.cerrando) return;

      this.iframeSrc = this.modulo.demoUrl;
      this.iniciarAvisoExtensionSiNoCarga();
    });
  });
}

abrirDemoNuevaPestana(): void {
  if (typeof window === 'undefined') return;

  const nuevaVentana = window.open(
    this.demoDirectUrl,
    '_blank',
    'noopener,noreferrer'
  );

  if (nuevaVentana) {
    nuevaVentana.opener = null;
  }
}

cerrarAvisoDemo(): void {
  this.avisoDemoCerrado = true;
  this.mostrarAvisoExtension = false;
}

private iniciarAvisoExtensionSiNoCarga(): void {
  if (this.iframeFallbackTimer) {
    clearTimeout(this.iframeFallbackTimer);
    this.iframeFallbackTimer = null;
  }

  this.iframeFallbackTimer = setTimeout(() => {
    if (this.destroyed || this.cerrando) return;

    if (this.cargando) {
      this.cargando = false;
      this.preparando = false;
      this.mostrarAvisoExtension = true;
    }
  }, this.iframeFallbackMs);
}

private prepararSalidaInteractiva(): void {
  this.liberarFocoActivo();

  const host = this.el.nativeElement as HTMLElement;
  const contenido = host.querySelector('.modal-contenido') as HTMLElement | null;
  const overlay = host.querySelector('.modal-overlay') as HTMLElement | null;

  /*
    En móvil, especialmente con iframe embebido, conviene cortar interacción
    apenas empieza el cierre para evitar que el último touch quede capturado.
  */
  host.style.pointerEvents = 'none';
  contenido?.style.setProperty('pointer-events', 'none', 'important');
  overlay?.style.setProperty('pointer-events', 'none', 'important');
}

private liberarFocoActivo(): void {
  if (typeof document === 'undefined') return;

  const active = document.activeElement;

  if (active instanceof HTMLElement && typeof active.blur === 'function') {
    active.blur();
  }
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

  if (this.iframeFallbackTimer) {
    clearTimeout(this.iframeFallbackTimer);
    this.iframeFallbackTimer = null;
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