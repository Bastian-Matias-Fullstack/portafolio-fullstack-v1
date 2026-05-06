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
    name: 'Arreglo urgente de sistema',
    tagline: 'Resuelvo bugs, errores visibles o flujos rotos que necesitan salir esta semana.',
    delivery: 'Entrega: 1–3 días',
    bullets: [
      'Fix de errores en .NET o Angular',
      'Corrección de pantallas, formularios o lógica puntual',
      'Ajustes rápidos de UI o rendimiento'
    ],
    fromPrice: 'CLP $99.000 – $220.000'
  },
  {
    id: 'api',
    name: 'Integración / API puntual',
    tagline: 'Conecto sistemas o endpoints cuando necesitas que algo empiece a funcionar ya.',
    delivery: 'Entrega: 2–5 días',
    bullets: [
      'Endpoint puntual o integración específica',
      'Swagger o documentación básica',
      'Prueba funcional y deploy según entorno'
    ],
    fromPrice: 'CLP $149.000 – $320.000'
  },
  {
    id: 'landing',
    name: 'Landing Page Express',
    tagline: 'Página rápida para validar una campaña, servicio o negocio sin entrar a un proyecto grande.',
    delivery: 'Entrega: 3–5 días',
    bullets: [
      'Diseño responsive y moderno',
      'Formulario conectado a tu correo o WhatsApp',
      'Estructura lista para conversión básica'
    ],
    fromPrice: 'CLP $169.000 – $330.000'
  },
{
  id: 'dashboard',
  name: 'Panel interno express',
  tagline: 'Vista interna simple para seguir métricas, estados o información clave de tu operación.',
  delivery: 'Entrega: 3–5 días',
  bullets: [
    'Panel interno simple y funcional',
    'Métricas, tablas o estados clave',
    'Alcance acotado dentro de mi stack actual'
  ],
  fromPrice: 'CLP $199.000 – $320.000'
},
{
  id: 'ia',
  name: 'Automatización operativa con IA',
  tagline: 'Próximamente: pensado para tareas puntuales, flujos simples y automatización asistida con IA.',
  delivery: '',
  bullets: [
    'Pensado para casos puntuales y bien delimitados',
    'Automatización simple con revisión humana',
    'Disponible próximamente para casos seleccionados'
  ],
  fromPrice: 'Disponible próximamente'
}
];
readonly expressRules = {
  responseLabel: 'Respuesta inicial el mismo día hábil',
  initialPayment: '50% inicial para comenzar',
  finalPayment: '50% final contra entrega',
  paymentMethod: 'Transferencia bancaria o medio acordado previamente',
  includedAdjustments: '1 ronda breve de ajustes incluida',
  requoteRule: 'Si el alcance crece o aparecen nuevas dependencias, se recotiza y pasa a solución mayor.'
};

readonly expressReference = {
  badge: 'Referencia disponible',
  title: 'Ver referencia de trabajo y capacidad técnica',
  summary: 'Antes de escribir, también puedes revisar una referencia funcional para evaluar el nivel de ejecución, enfoque y criterio de producto.',
  cta: 'Ver referencia'
};



  // ===============================
  //  CTA – CALENDLY
  // ===============================
abrirAgendar(origin: string = 'unknown') {
  this.analytics.trackCtaClick({
    module: 'express',
    origin,
    target: 'calendly_modal'
  });

  this.analytics.trackModalOpen({
    module: 'express',
    modal: 'agendar',
    origin
  });

  (document.activeElement as HTMLElement | null)?.blur();

  this.modalAgendar = true;
    this.scrollLock.lock();

}

cerrarAgendar() {
  this.analytics.trackModalClose({
    module: 'express',
    modal: 'agendar'
  });

  this.modalAgendar = false;
  this.scrollLock.unlock();
}

  // ===============================
  //  MODAL EXPRESS
  // ===============================
abrirExpress(servicio?: string, origin: string = 'unknown') {
  const service = servicio ?? 'general';

  this.analytics.trackCtaClick({
    module: 'express',
    origin,
    target: 'express_modal',
    service
  });

  this.analytics.trackModalOpen({
    module: 'express',
    modal: 'express',
    origin,
    service
  });

  this.analytics.trackServiceInterest(service, {
    module: 'express',
    origin
  });

  (document.activeElement as HTMLElement | null)?.blur();

  this.servicioSeleccionado = service;
  this.modalExpress = true;
  this.scrollLock.lock();
}

cerrarExpress() {
  this.analytics.trackModalClose({
    module: 'express',
    modal: 'express',
    service: this.servicioSeleccionado ?? 'general'
  });

  this.modalExpress = false;
  this.scrollLock.unlock();
}

  // ===============================
  //  CTA EXPRESS (WhatsApp VIA MODAL)
  // ===============================
contactWhatsApp(servicio?: string, origin: string = 'unknown') {
  this.abrirExpress(servicio, origin);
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
  origin: string = 'reference_block',
  mode: ExpressReferenceMode = 'tecnica'
): void {
  this.analytics.trackCtaClick({
    module: 'express',
    origin,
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
