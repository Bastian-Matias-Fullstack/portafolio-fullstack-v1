import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CtaAgendarComponent } from '../../shared/components/cta-agendar/cta-agendar.component';
import { ModalExpressComponent } from '../../shared/components/modal-express/modal-express.component';
import { ScrollLockService } from '../../core/services/scroll-lock.service';
import { AnalyticsService } from '../../core/services/analytics.service';
import { LegalappWarmupService } from '../../core/services/legalapp-warmup.service';
interface ExpressService {
  id: string;
  name: string;
  tagline: string;
  delivery: string;
  bullets: string[];
  fromPrice: string;
}
type ExpressReferenceMode = 'real' | 'tecnica';

@Component({
  selector: 'app-servicios-express',
  standalone: true,
  imports: [CommonModule, CtaAgendarComponent, ModalExpressComponent],
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.css']
})
export class ServiciosExpressComponent implements OnInit, OnDestroy {
  // ===============================
  //  ESTADOS DE MODALES
  // ===============================
modalAgendar = false;            // Calendly
modalExpress = false;            // NUEVO Modal Express
servicioSeleccionado: string | null = null;
modalExpressSource = 'express_page';
modalAgendarSource = 'express_page';
constructor(
  public router: Router,
  private route: ActivatedRoute,
  private scrollLock: ScrollLockService,
  private analytics: AnalyticsService,
  private legalappWarmupService: LegalappWarmupService
) {}

ngOnInit(): void {
  if (!this.route.snapshot.fragment) {
    this.forceScrollToTop();
  }

  this.analytics.trackPageView('servicios_express', {
    module: 'express'
  });
}
  // ===============================
  //  LISTA DE SERVICIOS EXPRESS
  // ===============================
services: ExpressService[] = [
  {
    id: 'fix',
    name: 'Fix Express',
    tagline: 'Corrección puntual de errores, pantallas, formularios o flujos que necesitan volver a funcionar.',
    delivery: 'Desde 1–3 días hábiles en casos simples',
    bullets: [
      'Fix de errores en .NET, Angular, SQL Server o frontend',
      'Corrección de pantallas, formularios, validaciones o lógica puntual',
      'Si la causa no está clara, primero se revisa como Diagnóstico Express'
    ],
    fromPrice: 'Desde CLP $99.000'
  },
  {
    id: 'api',
    name: 'API / Integración Express',
    tagline: 'Conexión puntual entre formularios, sistemas, APIs, bases de datos o endpoints acotados.',
    delivery: 'Desde 3–7 días hábiles',
    bullets: [
      'Endpoint puntual, ajuste de API o integración específica',
      'Validación de origen, destino, datos y autenticación',
      'APIs externas, tokens o flujos con riesgo se cotizan según diagnóstico'
    ],
    fromPrice: 'Desde CLP $180.000'
  },
  {
    id: 'landing',
    name: 'Landing Express',
    tagline: 'Página one-page para presentar una oferta, captar contactos y dejar un canal de acción claro.',
    delivery: 'Desde 3–7 días hábiles',
    bullets: [
      'Diseño responsive orientado a conversión básica',
      'CTA, WhatsApp o formulario según alcance acordado',
      'Si falta oferta, textos o estructura, primero se ordena como diagnóstico'
    ],
    fromPrice: 'Desde CLP $180.000'
  },
  {
    id: 'dashboard',
    name: 'Dashboard Express',
    tagline: 'Panel simple para visualizar datos, contactos, estados, métricas o registros clave.',
    delivery: 'Desde 5–10 días hábiles',
    bullets: [
      'Vista simple con métricas, filtros o tabla operativa',
      'Puede conectarse a SQL, API o datos existentes si el alcance está claro',
      'Si no están claras fuentes, métricas o calidad de datos, parte como diagnóstico'
    ],
    fromPrice: 'Desde CLP $300.000'
  },
  {
    id: 'ia',
    name: 'Automatización / IA asistida',
    tagline: 'Evaluación de tareas repetitivas, flujos simples o apoyo con IA supervisada en casos puntuales.',
    delivery: '',
    bullets: [
      'Automatizaciones simples, medibles y supervisables',
      'IA como apoyo, borrador, clasificación o resumen con revisión humana',
      'No incluye agentes autónomos, decisiones críticas, spam ni procesos 24/7'
    ],
    fromPrice: 'Bajo diagnóstico'
  }
];
readonly diagnosticExpress = {
  badge: 'Ruta recomendada si el caso no está claro',
  title: 'Diagnóstico Express',
  summary: 'Para casos donde todavía no está clara la causa, el alcance, los datos, la integración o la viabilidad. Primero revisamos el problema, clasificamos el caso y definimos el siguiente paso sin prometer implementación a ciegas.',
  fromPrice: 'Desde CLP $60.000',
  bullets: [
    'Revisión inicial del problema, flujo o necesidad',
    'Clasificación: Fix, API, Landing, Dashboard, Automatización o Proyecto mayor',
    'Riesgos, requisitos y recomendación de siguiente paso'
  ],
  cta: 'Consultar diagnóstico'
};
readonly expressRules = {
  responseLabel: 'Respuesta inicial el mismo día hábil',
  initialPayment: '50% inicial para reservar bloque de trabajo y comenzar',
  finalPayment: '50% final contra entrega del alcance acordado',
  paymentMethod: 'Transferencia bancaria o medio acordado previamente',
  includedAdjustments: '1 ronda breve de ajustes incluida si aplica al servicio',
  scheduleRule: 'Los plazos corren desde que están disponibles accesos, contenido, datos y pago inicial.',
  diagnosticRule: 'Si el problema, datos, integración o alcance no están claros, primero se trabaja como Diagnóstico Express.',
  requoteRule: 'Si el alcance crece, aparecen nuevas dependencias o deja de ser Express, se recotiza y pasa a una etapa mayor.'
};

readonly expressReference = {
  badge: 'Demo técnica funcional',
  title: 'Ver demo técnica funcional y criterio de ejecución',
  summary: 'Antes de escribir, también puedes revisar una demo técnica funcional para evaluar mi forma de construir, documentar y presentar una solución realista.',
  cta: 'Ver demo técnica'
};



  // ===============================
  //  CTA – CALENDLY
  // ===============================
abrirAgendar(source: string = 'unknown') {
  this.modalAgendarSource = source;

  this.analytics.trackCtaClick({
    module: 'express',
    source,
    target: 'calendly_modal'
  });

  this.analytics.trackModalOpen({
    module: 'express',
    modal: 'agendar',
    source
  });

  (document.activeElement as HTMLElement | null)?.blur();

  this.modalAgendar = true;
  this.scrollLock.lock();
}

cerrarAgendar() {
  const source = this.modalAgendarSource || 'express_page';

  this.analytics.trackModalClose({
    module: 'express',
    modal: 'agendar',
    source
  });

  this.modalAgendar = false;
  this.modalAgendarSource = 'express_page';
  this.scrollLock.unlock();
}

  // ===============================
  //  MODAL EXPRESS
  // ===============================
abrirExpress(servicio?: string, source: string = 'unknown') {
  const service = servicio ?? 'general';

  this.modalExpressSource = source;

  this.analytics.trackCtaClick({
    module: 'express',
    source,
    target: 'express_modal',
    service
  });

  this.analytics.trackModalOpen({
    module: 'express',
    modal: 'express',
    source,
    service
  });

  this.analytics.trackServiceInterest(service, {
    module: 'express',
    source
  });

  (document.activeElement as HTMLElement | null)?.blur();

  this.servicioSeleccionado = service;
  this.modalExpress = true;
  this.scrollLock.lock();
}

cerrarExpress() {
  const service = this.servicioSeleccionado ?? 'general';
  const source = this.modalExpressSource || 'express_page';

  this.analytics.trackModalClose({
    module: 'express',
    modal: 'express',
    source,
    service
  });

  this.modalExpress = false;
  this.servicioSeleccionado = null;
  this.modalExpressSource = 'express_page';
  this.scrollLock.unlock();
}

  // ===============================
  //  CTA EXPRESS (WhatsApp VIA MODAL)
  // ===============================
contactWhatsApp(servicio?: string, source: string = 'unknown') {
  this.abrirExpress(servicio, source);
}

  // ===============================
  //  NAVEGACIÓN
  // ===============================
  goHome() {
    this.router.navigate(['/']);
  }

  irAGuia() {
    this.router.navigate(['/explorar']);
  }
irAReferenciaDemo(
  source: string = 'reference_block',
  mode: ExpressReferenceMode = 'tecnica'
): void {
  this.analytics.trackCtaClick({
    module: 'express',
    source,
    target: 'reference_demo',
    referenceMode: mode
  });

  this.legalappWarmupService.precalentar();

  this.router.navigate(
    ['/tecnico'],
    {
      queryParams: {
        from: 'express',
        focus: 'legalapp',
        ref: mode
      }
    }
  );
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

  ngOnDestroy(): void {
  this.modalAgendar = false;
  this.modalExpress = false;
  this.scrollLock.clear();
  }

}
