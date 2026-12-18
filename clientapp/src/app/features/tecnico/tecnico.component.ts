import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TecnicoService } from './tecnico.service';
import { TECNICO_CONFIG } from './config/tecnico.config';
import { TecnicoModule } from './models/tecnico-module.model';
import { ModalDemoComponent } from './modal-demo/modal-demo.component';
import { ScrollLockService } from '../../core/services/scroll-lock.service';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LegalappWarmupService } from '../../core/services/legalapp-warmup.service';

type TecnicoOrigin = 'directo' | 'empresas' | 'express' | 'guia';

type ExpressReferenceMode = 'real' | 'tecnica';

interface TecnicoCardPresentation {
  nombre: string;
  descripcion: string;
  impactLine: string;
  tecnologias: string[];
  flujos: string[];
  evaluas: string[];
}

interface TecnicoContextPresentation {
  sectionTitle: string;
  sectionSubtitle: string;
  ctaLabel: string;
  cards: Record<string, TecnicoCardPresentation>;
}

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-tecnico',
  standalone: true,
  imports: [CommonModule, ModalDemoComponent],
  templateUrl: './tecnico.component.html',
  styleUrls: ['./tecnico.component.css']
})
export class TecnicoComponent implements OnInit, AfterViewInit, OnDestroy {

  readonly controlLexRepo = TECNICO_CONFIG.repos.casos;
  readonly portfolioRepo = TECNICO_CONFIG.portfolioRepo;
  modulos: TecnicoModule[] = [];
  modalAbierto = false;
  moduloSeleccionado!: TecnicoModule;
  fromEmpresas = false;
  fromExpress = false;
  fromGuia = false;
  focus: string | null = null;
  isCalendlyOpen = false;
  expressReferenceMode: ExpressReferenceMode = 'tecnica';

  private viewReady = false;
  private inboundFocusHandled = false;
  private pendingModuleId: string | null = null;

  private motionDisabled = false;
  private postModalUnlockTimer: ReturnType<typeof setTimeout> | null = null;
  private postModalUnlockRaf: number | null = null;
  private readonly tecnicoContextos: Record<TecnicoOrigin, TecnicoContextPresentation> = {
  directo: {
    sectionTitle: 'Explorar los tres módulos de ControlLex',
    sectionSubtitle: 'Prueba flujos de negocio, validaciones y seguridad. La demo puede tardar en iniciar; el código y la documentación no requieren acceder al entorno demo.',
    ctaLabel: 'Abrir demo técnica',
    cards: {
      casos: {
        nombre: 'Gestión de Casos Jurídicos',
        descripcion: 'Módulo avanzado para el manejo integral de casos jurídicos, con arquitectura limpia, validaciones robustas y flujos profesionales.',
        impactLine: 'CRUD avanzado + reglas de negocio + filtros reales.',
        tecnologias: [
          '.NET 8',
          'Clean Architecture',
          'EF Core 8',
          'JWT Auth + Policies',
          'FluentValidation',
          'SQL Server',
          'JavaScript',
          'Bootstrap'
        ],
        flujos: [
          'CRUD avanzado de casos',
          'Paginación y filtros combinados',
          'Creación automática de cliente',
          'Roles y permisos basados en JWT',
          'Cierre técnico con reglas de negocio'
        ],
        evaluas: [
          'Validaciones',
          'Filtros combinados',
          'Permisos aplicados'
        ]
      },
      roles: {
        nombre: 'Gestión de Roles',
        descripcion: 'Módulo para administrar roles y permisos con control de acceso estricto, asociación rol-usuario y validación en backend.',
        impactLine: 'Autorización con roles, claims y policies + asignación de roles.',
        tecnologias: [
          '.NET 8',
          'EF Core 8',
          'Roles / Claims',
          'JWT + Policies',
          'Lógica desacoplada',
          'SQL Server'
        ],
        flujos: [
          'CRUD de roles',
          'Asignación de permisos',
          'Asociación de roles a usuarios',
          'Validación de acceso'
        ],
        evaluas: [
          'Policies en endpoints',
          'Asociación rol → usuario',
          'Acceso condicionado en UI'
        ]
      },
      usuarios: {
        nombre: 'Administración de Usuarios',
        descripcion: 'Sistema para gestionar usuarios, activación, edición y seguridad aplicada, con autenticación y control de acceso por roles.',
        impactLine: 'Gestión completa: activar, editar, asignar roles.',
        tecnologias: [
          '.NET 8',
          'EF Core 8',
          'JWT + Policies',
          'SQL Server',
          'Hashing seguro',
          'Servicios limpios'
        ],
        flujos: [
          'Crear usuario',
          'Editar / Activar / Desactivar',
          'Asignar roles',
          'Cambiar contraseña con validación avanzada'
        ],
        evaluas: [
          'Activación / desactivación',
          'Cambio seguro de contraseña',
          'Control de acceso y seguridad aplicada'
        ]
      }
    }
  },

  empresas: {
    sectionTitle: 'Validación técnica para sistemas internos',
    sectionSubtitle: 'Estos módulos muestran cómo una solución empresarial puede organizar operación, seguridad, usuarios y flujo de trabajo con una base técnica mantenible.',
    ctaLabel: 'Ver módulo en funcionamiento',
    cards: {
      casos: {
        nombre: 'Gestión de Casos y Flujo Operativo',
        descripcion: 'Referencia de un módulo interno para registrar solicitudes, controlar estados, aplicar reglas de negocio y mantener trazabilidad sobre la operación diaria.',
        impactLine: 'Permite ordenar solicitudes, estados y responsables dentro de un flujo empresarial.',
        tecnologias: [
          'Control de estados',
          'Trazabilidad',
          'Reglas de negocio',
          'Permisos aplicados',
          'Reportes operativos'
        ],
        flujos: [
          'Registro y seguimiento de casos',
          'Estados del proceso operativo',
          'Validaciones según rol',
          'Cierre con reglas de negocio',
          'Consulta y trazabilidad de gestión'
        ],
        evaluas: [
          'Control del flujo',
          'Trazabilidad operativa',
          'Validaciones de negocio',
          'Permisos por perfil'
        ]
      },
      roles: {
        nombre: 'Roles, Permisos y Control de Acceso',
        descripcion: 'Referencia para validar cómo se organiza la seguridad interna del sistema mediante roles, permisos y restricciones según tipo de usuario.',
        impactLine: 'Ayuda a separar responsabilidades y proteger acciones críticas del sistema.',
        tecnologias: [
          'Roles internos',
          'Permisos por módulo',
          'Control de acceso',
          'Seguridad backend',
          'Usuarios autorizados'
        ],
        flujos: [
          'Creación y edición de roles',
          'Asignación de permisos',
          'Relación rol-usuario',
          'Validación de acceso por módulo'
        ],
        evaluas: [
          'Acceso por perfil',
          'Permisos por módulo',
          'Seguridad aplicada',
          'Control de acciones internas'
        ]
      },
      usuarios: {
        nombre: 'Administración de Usuarios y Seguridad Operativa',
        descripcion: 'Referencia de un módulo para alta, edición, activación, asignación de roles y gestión segura de cuentas dentro de un entorno interno.',
        impactLine: 'Centraliza usuarios, accesos y cambios de estado dentro del sistema.',
        tecnologias: [
          'Gestión de usuarios',
          'Activación segura',
          'Asignación de roles',
          'Credenciales',
          'Control operativo'
        ],
        flujos: [
          'Crear y editar usuarios',
          'Activar o desactivar cuentas',
          'Asignar roles',
          'Actualizar credenciales',
          'Controlar acceso según perfil'
        ],
        evaluas: [
          'Ciclo de vida del usuario',
          'Seguridad de cuenta',
          'Asignación de acceso',
          'Administración interna'
        ]
      }
    }
  },

  express: {
    sectionTitle: 'Referencia técnica para entregas puntuales',
    sectionSubtitle: 'Revisa ejemplos de estructura, seguridad, interfaz y lógica aplicada para validar cómo abordo entregas acotadas con una base técnica seria.',
    ctaLabel: 'Ver referencia técnica',
    cards: {
      casos: {
        nombre: 'Referencia técnica de lógica y flujo',
        descripcion: 'Ejemplo funcional para validar cómo estructuro una solución con reglas de negocio, estados, validaciones y una interfaz clara.',
        impactLine: 'Muestra criterio técnico aplicable a entregas rápidas, fixes, ajustes o mejoras puntuales.',
        tecnologias: [
          'Base real',
          'UI clara',
          'Backend funcional',
          'Validaciones',
          'Seguridad aplicada'
        ],
        flujos: [
          'Flujo funcional completo',
          'Validaciones aplicadas',
          'Estados y acciones claras',
          'Interfaz preparada para operación',
          'Base ordenada para crecer si hace falta'
        ],
        evaluas: [
          'Criterio técnico',
          'Orden de implementación',
          'Calidad de interfaz',
          'Validaciones aplicadas'
        ]
      },
      roles: {
        nombre: 'Referencia técnica de permisos',
        descripcion: 'Ejemplo de cómo aplico control de acceso, separación de responsabilidades y permisos para proteger acciones del sistema.',
        impactLine: 'Útil para validar seguridad y orden cuando un entregable necesita usuarios o acciones restringidas.',
        tecnologias: [
          'Roles',
          'Permisos',
          'JWT',
          'Acceso controlado',
          'Backend seguro'
        ],
        flujos: [
          'Definición de roles',
          'Asignación de permisos',
          'Control de acceso',
          'Validación desde backend'
        ],
        evaluas: [
          'Seguridad aplicada',
          'Permisos por acción',
          'Separación de responsabilidades',
          'Control técnico'
        ]
      },
      usuarios: {
        nombre: 'Referencia técnica de usuarios',
        descripcion: 'Ejemplo funcional para validar gestión de usuarios, edición, activación, credenciales y relación con roles internos.',
        impactLine: 'Muestra cómo resuelvo entregables que necesitan administración básica o control interno de usuarios.',
        tecnologias: [
          'Usuarios',
          'Credenciales',
          'Roles',
          'Validaciones',
          'Gestión segura'
        ],
        flujos: [
          'Crear y editar usuarios',
          'Activar o desactivar acceso',
          'Asignar rol correspondiente',
          'Actualizar credenciales de forma controlada'
        ],
        evaluas: [
          'Gestión de usuarios',
          'Seguridad de cuenta',
          'Validaciones',
          'Orden operativo'
        ]
      }
    }
  },

  guia: {
    sectionTitle: 'Ejemplos para entender qué tipo de solución necesitas',
    sectionSubtitle: 'Explora estos módulos como referencia. Si tu necesidad es puntual, puede calificar como Express; si requiere usuarios, permisos o varios procesos, probablemente corresponde a Empresas.',
    ctaLabel: 'Explorar ejemplo',
    cards: {
      casos: {
        nombre: 'Ejemplo de flujo operativo',
        descripcion: 'Referencia para entender cómo se ve una solución cuando necesitas registrar información, controlar estados y dar seguimiento a un proceso.',
        impactLine: 'Ayuda a identificar si tu caso es una mejora puntual o parte de un sistema interno mayor.',
        tecnologias: [
          'Flujo de trabajo',
          'Estados',
          'Seguimiento',
          'Validaciones',
          'Trazabilidad'
        ],
        flujos: [
          'Registro de información',
          'Seguimiento de estados',
          'Acciones según avance',
          'Cierre del proceso'
        ],
        evaluas: [
          'Nivel de complejidad',
          'Necesidad de seguimiento',
          'Control del proceso',
          'Trazabilidad'
        ]
      },
      roles: {
        nombre: 'Ejemplo de permisos y perfiles',
        descripcion: 'Referencia para entender cuándo una solución necesita perfiles distintos, permisos y acceso controlado por tipo de usuario.',
        impactLine: 'Si varias personas usan el sistema con responsabilidades distintas, probablemente necesitas roles.',
        tecnologias: [
          'Perfiles',
          'Permisos',
          'Acceso',
          'Usuarios',
          'Seguridad'
        ],
        flujos: [
          'Crear perfiles',
          'Asignar permisos',
          'Definir accesos',
          'Controlar acciones disponibles'
        ],
        evaluas: [
          'Usuarios con responsabilidades distintas',
          'Accesos restringidos',
          'Seguridad interna',
          'Orden de permisos'
        ]
      },
      usuarios: {
        nombre: 'Ejemplo de administración de usuarios',
        descripcion: 'Referencia para entender cómo se gestiona una solución cuando hay cuentas, accesos, activación y cambios de permisos.',
        impactLine: 'Sirve para diferenciar una solución simple de un sistema con administración interna.',
        tecnologias: [
          'Cuentas',
          'Accesos',
          'Activación',
          'Roles',
          'Gestión interna'
        ],
        flujos: [
          'Crear usuarios',
          'Editar información',
          'Activar o desactivar cuentas',
          'Asignar acceso correspondiente'
        ],
        evaluas: [
          'Necesidad de cuentas',
          'Administración interna',
          'Control de accesos',
          'Gestión de usuarios'
        ]
      }
    }
  }
};

  private readonly handleVisibilityChange = () => {
  if (typeof document === 'undefined') return;

  if (document.hidden) {
    this.legalappWarmupService.stopKeepAlive();
  } else {
    this.legalappWarmupService.startKeepAlive();
    this.legalappWarmupService.precalentar();
  }
};

  constructor(private tecnicoService: TecnicoService, private route: ActivatedRoute,
  private router: Router,  private scrollLock: ScrollLockService, private legalappWarmupService: LegalappWarmupService) { }

  // ============================================================
  // CICLO DE VIDA
  // ============================================================
ngOnInit(): void {
  this.forceScrollTop();
  this.cargarModulos();

  this.legalappWarmupService.warmupSilencioso().catch(() => {
    // silencioso a propósito
  });

  this.legalappWarmupService.startKeepAlive();

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
  }

this.route.queryParamMap.subscribe(params => {
  const from = params.get('from');

  this.fromEmpresas = from === 'empresas';
  this.fromExpress = from === 'express';
  this.fromGuia = from === 'guia';
  this.focus = params.get('focus');
const expressRef = params.get('ref');

this.expressReferenceMode =
  this.fromExpress && expressRef === 'real'
    ? 'real'
    : 'tecnica';
  this.pendingModuleId = this.resolveInboundModuleId(this.focus);

  if (this.pendingModuleId) {
    this.legalappWarmupService.precalentar();
    this.tryHandleInboundFocus();
    return;
  }

if (this.fromGuia) {
  this.tryHandleGuiaFocus();
}
});
}

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;

    if (window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.motionDisabled = true;
      this.viewReady = true;
      this.tryHandleInboundFocus();
      return;
    }

    // FIX IMPORTANTE: Esperar a que Angular renderice TODO
requestAnimationFrame(() => {
  setTimeout(() => {
    if (!this.route.snapshot.fragment) {
      this.forceScrollTop();
    }

    this.animarHero();
    this.animarSeccionesAdvanced();
    this.animarTarjetas();
    this.initCardTilt();
    this.initParallaxBackgroundScrollTrigger();
    this.animarFooter();

    this.viewReady = true;
    this.tryHandleInboundFocus();
  }, 200);
});
  }

ngOnDestroy(): void {
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
  }

  this.cancelarLiberacionScrollPendiente();
  this.liberarFocoActivo();

  this.modalAbierto = false;
  this.isCalendlyOpen = false;
  this.scrollLock.clear();
  this.legalappWarmupService.stopKeepAlive();

  if (!this.motionDisabled) {
    ScrollTrigger.getAll().forEach(t => t.kill());
  }
}
scrollToModulos(): void {
  this.legalappWarmupService.precalentar();

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const target = document.getElementById('modulos-tecnicos');
  if (!target) return;

  const offset = 24;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top,
    behavior: this.motionDisabled ? 'auto' : 'smooth'
  });
}
precalentarLegalApp(): void {
  this.legalappWarmupService.precalentar();
}
get origenTecnico(): TecnicoOrigin {
  if (this.fromEmpresas) return 'empresas';
  if (this.fromExpress) return 'express';
  if (this.fromGuia) return 'guia';

  return 'directo';
}

get contextoTecnico(): TecnicoContextPresentation {
  return this.tecnicoContextos[this.origenTecnico];
}

getSectionTitle(): string {
  if (this.fromExpress && this.expressReferenceMode === 'real') {
    return 'Referencia real de implementación';
  }

  return this.contextoTecnico.sectionTitle;
}

getSectionSubtitle(): string {
  if (this.fromExpress && this.expressReferenceMode === 'real') {
    return 'Explora una implementación funcional usada como evidencia de capacidad, criterio técnico, claridad de interfaz y forma de resolver flujos reales.';
  }

  return this.contextoTecnico.sectionSubtitle;
}

getCardView(modulo: TecnicoModule): TecnicoCardPresentation {
  const contextual = this.contextoTecnico.cards[modulo.id];

  if (contextual) {
    return contextual;
  }

  return {
    nombre: modulo.nombre,
    descripcion: modulo.descripcion,
    impactLine: '',
    tecnologias: modulo.tecnologias,
    flujos: modulo.flujos,
    evaluas: []
  };
}

getCardTitle(modulo: TecnicoModule): string {
  return this.getCardView(modulo).nombre;
}

getCardDescription(modulo: TecnicoModule): string {
  return this.getCardView(modulo).descripcion;
}

getCardImpact(modulo: TecnicoModule): string {
  return this.getCardView(modulo).impactLine;
}

getCardBadges(modulo: TecnicoModule): string[] {
  return this.getCardView(modulo).tecnologias;
}

getCardFlows(modulo: TecnicoModule): string[] {
  return this.getCardView(modulo).flujos;
}

getCardEvalItems(modulo: TecnicoModule): string[] {
  return this.getCardView(modulo).evaluas;
}

getCardCtaLabel(): string {
  return this.contextoTecnico.ctaLabel;
}

private forceScrollTop(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

private resolveInboundModuleId(focus: string | null): string | null {
  switch ((focus ?? '').toLowerCase()) {
    case 'legalapp':
    case 'demo-legalapp':
    case 'casos':
      return 'casos';

    case 'roles':
      return 'roles';

    case 'usuarios':
      return 'usuarios';

    default:
      return null;
  }
}

private tryHandleInboundFocus(): void {
  if (!this.viewReady || this.inboundFocusHandled || !this.pendingModuleId) return;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  this.inboundFocusHandled = true;

  requestAnimationFrame(() => {
    setTimeout(() => {
let scrollTarget: HTMLElement | null = null;

if (this.fromExpress) {
  scrollTarget = document.getElementById('express-reference-entry');
} else if (this.fromEmpresas) {
  scrollTarget = document.getElementById('empresas-reference-entry');
} else if (this.fromGuia) {
  scrollTarget = document.getElementById('guia-reference-entry');
} else {
  scrollTarget = document.getElementById('modulos-tecnicos');
}

if (scrollTarget) {
  const isMobile = window.innerWidth <= 768;

  const offset = this.fromExpress
    ? (isMobile ? 88 : 96)
    : this.fromEmpresas
      ? (isMobile ? 82 : 74)
      : this.fromGuia
        ? (isMobile ? 82 : 74)
        : 24;

  const top = scrollTarget.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top,
    behavior: this.motionDisabled ? 'auto' : 'smooth'
  });
}

this.legalappWarmupService.precalentar();

      
    }, 280);
  });
}
  // ============================================================
  // DATA
  // ============================================================
  cargarModulos(): void {
    this.modulos = this.tecnicoService.getModulosTecnicos();
  }

  // ============================================================
  // MODAL
  // ============================================================
abrirModal(modulo: TecnicoModule, event?: MouseEvent): void {
  event?.stopPropagation();
  event?.preventDefault();

  if (this.modalAbierto || this.isCalendlyOpen) return;

  this.cancelarLiberacionScrollPendiente();
  this.liberarFocoActivo();

  this.legalappWarmupService.precalentar();
  this.moduloSeleccionado = modulo;
  this.modalAbierto = true;
  this.scrollLock.lock();
}

cerrarModal(): void {
  if (!this.modalAbierto) return;

  this.modalAbierto = false;
  this.liberarScrollDespuesDeCerrarModal();
}
private liberarScrollDespuesDeCerrarModal(): void {
  this.cancelarLiberacionScrollPendiente();
  this.liberarFocoActivo();

  if (typeof window === 'undefined') {
    this.scrollLock.clear();
    return;
  }

  /*
    En móvil damos 1 frame + unos ms para que Angular retire el componente,
    el iframe desaparezca y el navegador suelte el gesto táctil anterior.
  */
  this.postModalUnlockRaf = window.requestAnimationFrame(() => {
    this.postModalUnlockRaf = null;

    this.postModalUnlockTimer = setTimeout(() => {
      this.postModalUnlockTimer = null;

      if (this.modalAbierto || this.isCalendlyOpen) return;

      this.liberarFocoActivo();
      this.scrollLock.clear();

      /*
        Segunda pasada defensiva:
        corrige casos móviles donde el primer restore ocurre mientras el browser
        todavía está terminando el ciclo touch/click del cierre.
      */
      window.requestAnimationFrame(() => {
        if (this.modalAbierto || this.isCalendlyOpen) return;
        this.scrollLock.clear();
      });
    }, 80);
  });
}

private cancelarLiberacionScrollPendiente(): void {
  if (this.postModalUnlockTimer) {
    clearTimeout(this.postModalUnlockTimer);
    this.postModalUnlockTimer = null;
  }

  if (this.postModalUnlockRaf !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(this.postModalUnlockRaf);
    this.postModalUnlockRaf = null;
  }
}

private liberarFocoActivo(): void {
  if (typeof document === 'undefined') return;

  const active = document.activeElement;

  if (active instanceof HTMLElement && typeof active.blur === 'function') {
    active.blur();
  }
}


  // ============================================================
  // COPIAR AL PORTAPAPELES
  // ============================================================
  copyToClipboard(text?: string): void {
    if (!text || typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(text);
  }
  goHome(): void {
  this.router.navigate(['/']);
}
  volverAEmpresas(): void {
  this.router.navigate(['/empresas'], { fragment: 'demo-empresarial' });
  }
  
  volverAExpress(): void {
  this.router.navigate(['/servicios'], { fragment: 'express-referencia' });
}
volverAGuia(): void {
  this.router.navigate(['/explorar']);
}
private tryHandleGuiaFocus(intento = 0): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const maxIntentos = 14;

  if (!this.viewReady) {
    if (intento < maxIntentos) {
      setTimeout(() => this.tryHandleGuiaFocus(intento + 1), 90);
    }
    return;
  }

  const banner = document.getElementById('guia-reference-entry');

  if (!banner) {
    if (intento < maxIntentos) {
      setTimeout(() => this.tryHandleGuiaFocus(intento + 1), 90);
      return;
    }

    const fallback = document.getElementById('modulos-tecnicos');
    if (!fallback) return;

    const top = fallback.getBoundingClientRect().top + window.scrollY - 24;

    window.scrollTo({
      top,
      behavior: 'smooth'
    });

    return;
  }

  const isMobile = window.innerWidth <= 768;
  const offset = isMobile ? 24 : 24;
  const top = banner.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top,
    behavior: 'smooth'
  });

  setTimeout(() => {
    const refreshedBanner = document.getElementById('guia-reference-entry');
    if (!refreshedBanner) return;

    const refreshedTop =
      refreshedBanner.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: refreshedTop,
      behavior: 'auto'
    });
  }, 240);
}

openCalendlyModal(): void {
  this.isCalendlyOpen = true;
  this.scrollLock.lock();
}

closeCalendlyModal(): void {
  this.isCalendlyOpen = false;
  this.scrollLock.unlock();
}

  // ============================================================
  // GSAP · ANIMACIONES PRINCIPALES
  // ============================================================

  private animarHero(): void {
    const hero = document.querySelector('.hero-tecnico') as HTMLElement | null;
    if (!hero) return;

    const kicker = hero.querySelector('.hero-kicker');
    const titulo = hero.querySelector('h1');
    const subtitle = hero.querySelector('.hero-subtitle');
    const stats = hero.querySelectorAll('.hero-stats li');
    const ctas = hero.querySelectorAll('.hero-ctas .btn-primary, .hero-ctas .btn-ghost');
    const badges = hero.querySelectorAll('.hero-badge');

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(hero, { opacity: 0, y: -30, duration: 0.45 })
      .from(kicker, { opacity: 0, y: 10, duration: 0.3 }, '-=0.15')
      .from(titulo, { opacity: 0, y: 18, duration: 0.5 }, '-=0.05')
      .from(subtitle, { opacity: 0, y: 14, duration: 0.45 }, '-=0.1')
      .from(stats, { opacity: 0, y: 10, duration: 0.4, stagger: 0.06 }, '-=0.1')
      .from(ctas, { opacity: 0, y: 10, duration: 0.4, stagger: 0.08 }, '-=0.15')
      .from(badges, { opacity: 0, y: 6, duration: 0.35, stagger: 0.04 }, '-=0.25');
  }

  private animarSeccionesAdvanced(): void {
    const elementos = document.querySelectorAll<HTMLElement>('.sr-advanced');
    if (!elementos.length) return;

    elementos.forEach(el => {
      gsap.from(el, {
        opacity: 0,
        y: 45,
        scale: 0.98,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          end: 'top 40%',
          scrub: false,
          toggleActions: 'play none none reverse'
        }
      });
    });
  }

private animarTarjetas(): void {
  const tarjetas = document.querySelectorAll<HTMLElement>('.tarjeta-modulo');
  if (!tarjetas.length) return;

  gsap.from(tarjetas, {
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.modulos-section',
      start: 'top 80%',
      end: 'top 40%',
      toggleActions: 'play none none reverse',
      onEnter: () => this.initFloatingCards(),
      onEnterBack: () => this.initFloatingCards()
    }
  });
}
private initFloatingCards(): void {
  const cards = document.querySelectorAll<HTMLElement>('.tarjeta-modulo');
  if (!cards.length) return;

  cards.forEach((card, index) => {
    if (card.dataset['floatingReady'] === 'true') return;
    card.dataset['floatingReady'] = 'true';

    gsap.to(card, {
      y: index % 2 === 0 ? -4 : -5,
      duration: 4.8 + index * 0.32,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: index * 0.18
    });
  });
}

  // ============================================================
  // TILT 3D
  // ============================================================
private initCardTilt(): void {
  const cards = document.querySelectorAll<HTMLElement>('.tarjeta-modulo');
  if (!cards.length) return;

  const allowInteractiveTilt =
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  cards.forEach(card => {
    let mobileResetTimer: ReturnType<typeof setTimeout> | null = null;

    const resetCard = () => {
      if (mobileResetTimer) {
        clearTimeout(mobileResetTimer);
        mobileResetTimer = null;
      }

      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        z: 0,
        duration: 0.34,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    };

    if (!allowInteractiveTilt) {
  let startX = 0;
  let startY = 0;
  let moved = false;

  const resetCard = (duration = 0.42) => {
    if (mobileResetTimer) {
      clearTimeout(mobileResetTimer);
      mobileResetTimer = null;
    }

    card.classList.remove('is-touch-tilting');

    gsap.to(card, {
      rotationX: 0,
      rotationY: 0,
      z: 0,
      duration,
      ease: 'power3.out',
      overwrite: 'auto'
    });
  };

  const scheduleReset = (delay = 900, duration = 0.42) => {
    if (mobileResetTimer) {
      clearTimeout(mobileResetTimer);
    }

    mobileResetTimer = setTimeout(() => {
      resetCard(duration);
    }, delay);
  };

  const handleMobilePress = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') return;

    startX = event.clientX;
    startY = event.clientY;
    moved = false;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 3.2;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * -3.2;

    card.classList.add('is-touch-tilting');

    gsap.to(card, {
      rotationX: rotateX,
      rotationY: rotateY,
      z: 6,
      transformPerspective: 900,
      transformOrigin: 'center center',
      duration: 0.16,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    /*
      Reset de seguridad:
      aunque Android/Safari no dispare pointerup perfecto,
      la tarjeta vuelve sola al estado normal.
    */
    scheduleReset(950, 0.44);
  };

  const handleMobileMove = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') return;

    const dx = Math.abs(event.clientX - startX);
    const dy = Math.abs(event.clientY - startY);

    if (dx > 10 || dy > 10) {
      moved = true;
      scheduleReset(120, 0.28);
    }
  };

  const handleMobileRelease = () => {
    scheduleReset(moved ? 120 : 850, moved ? 0.28 : 0.42);
  };

  card.addEventListener('pointerdown', handleMobilePress, { passive: true });
  card.addEventListener('pointermove', handleMobileMove, { passive: true });
  card.addEventListener('pointerup', handleMobileRelease, { passive: true });
  card.addEventListener('pointercancel', () => resetCard(0.24), { passive: true });
  card.addEventListener('pointerleave', handleMobileRelease, { passive: true });
  return;
}

    const handleMove = (event: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 7;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * -7;

      gsap.to(card, {
        rotationX: rotateX,
        rotationY: rotateY,
        z: 10,
        transformPerspective: 1000,
        transformOrigin: 'center center',
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };

    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', resetCard);
  });
}
  // ============================================================
  // PARALLAX FONDO
  // ============================================================
  private initParallaxBackgroundScrollTrigger(): void {
    const bg = document.querySelector<HTMLElement>('.bg-parallax-layer');
    if (!bg) return;

    gsap.to(bg, {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: '.tecnico-page',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onLeave: () => bg.style.zIndex = '0',
        onEnterBack: () => bg.style.zIndex = '-1'
      }
    });
  }

  private animarFooter(): void {
    const footer = document.querySelector<HTMLElement>('#footer-tecnico');
    if (!footer) return;

    gsap.from(footer, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: footer,
        start: 'top bottom',  // se anima cuando entra en la pantalla
        toggleActions: 'play none none reverse'
      }
    });
  }



}
