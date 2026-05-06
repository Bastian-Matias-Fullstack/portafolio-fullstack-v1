import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnalyticsService } from '../../../core/services/analytics.service';

type ServiceKey = 'general' | 'fix' | 'api' | 'landing' | 'dashboard' | 'ia';

@Component({
  selector: 'app-modal-express',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-express.component.html',
  styleUrls: ['./modal-express.component.css']
})
export class ModalExpressComponent {
  constructor(private analytics: AnalyticsService) {}
  @Input() servicio: string | null = 'general';
  @Output() cerrar = new EventEmitter<void>();

  // ===============================
  // DATOS BASE
  // ===============================
  nombre = '';
  email = '';
  telefono = '';
  empresaProyecto = '';
  urgencia = 'Esta semana';
  descripcion = '';
  necesitaReunion = 'No por ahora';
  // ===============================
  // CAMPOS DINÁMICOS POR SERVICIO
  // ===============================
  // FIX
  stack = '';
  problemaVisible = '';
  evidenciaDisponible = '';
  accesoDisponibleFix = '';
  impactoActual = '';
  detalleAdicionalFix = '';

  // API
  sistemaOrigenApi = '';
  sistemaDestinoApi = '';
  documentacionApi = '';
  autenticacionApi = '';
  accionEsperadaApi = '';

  // LANDING
  objetivoLanding = '';
  ctaLanding = '';
  estadoContenidoLanding = '';
  materialVisualLanding = '';
  tipoConversionLanding = '';
  referenciaVisualLanding = '';

  // DASHBOARD
  metricasDashboard = '';
  fuenteDashboard = '';
  usuariosDashboard = '';
  frecuenciaDashboard = '';
  usoDashboard = '';

  // IA
  tareaIa = '';
  frecuenciaIa = '';
  nivelAutomatizacionIa = '';
  tipoMaterialIa = '';
  inputIa = '';
  outputIa = '';
  // GENERAL
  tipoNecesidadGeneral = '';
  impactoActualGeneral = '';

  // ===============================
  // CONFIG
  // ===============================
  private readonly numeroWhatsApp = '56933311504'; 
  private readonly calendlyUrl = 'https://calendly.com/bastian-dev-fullstack-mzjy/30min';

  // ===============================
  // NORMALIZACIÓN DE SERVICIO
  // ===============================
  get serviceKey(): ServiceKey {
    const allowed: ServiceKey[] = ['general', 'fix', 'api', 'landing', 'dashboard', 'ia'];
    return allowed.includes(this.servicio as ServiceKey)
      ? (this.servicio as ServiceKey)
      : 'general';
  }
get serviceLabel(): string {
  const labels: Record<ServiceKey, string> = {
    general: 'Caso Express',
    fix: 'Arreglo urgente de sistema',
    api: 'Integración / API puntual',
    landing: 'Landing Page Express',
    dashboard: 'Panel interno express',
    ia: 'Automatización operativa con IA — próximamente'
  };

  return labels[this.serviceKey];
}

  // ===============================
  // VALIDACIONES
  // ===============================
  get isEmailValid(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim());
  }

  get descripcionValida(): boolean {
    return this.descripcion.trim().length >= 20;
  }

  get telefonoValido(): boolean {
    return this.telefono.trim().length >= 8;
  }

  get baseValida(): boolean {
    return !!this.nombre.trim()
      && this.isEmailValid
      && this.telefonoValido
      && this.descripcionValida;
  }

  get serviceFieldsValid(): boolean {
    switch (this.serviceKey) {
  case 'fix':
    return !!this.stack.trim()
      && !!this.problemaVisible.trim()
      && !!this.evidenciaDisponible.trim()
      && !!this.accesoDisponibleFix.trim()
      && !!this.impactoActual.trim();

  case 'general':
  return !!this.tipoNecesidadGeneral.trim()
    && !!this.impactoActualGeneral.trim();

  case 'api':
    return !!this.sistemaOrigenApi.trim()
      && !!this.sistemaDestinoApi.trim()
      && !!this.documentacionApi.trim()
      && !!this.autenticacionApi.trim()
      && !!this.accionEsperadaApi.trim();

case 'landing':
  return !!this.objetivoLanding.trim()
    && !!this.ctaLanding.trim()
    && !!this.estadoContenidoLanding.trim()
    && !!this.materialVisualLanding.trim()
    && !!this.tipoConversionLanding.trim();

  case 'dashboard':
    return !!this.metricasDashboard.trim()
      && !!this.fuenteDashboard.trim()
      && !!this.frecuenciaDashboard.trim()
      && !!this.usoDashboard.trim();

case 'ia':
  return !!this.tareaIa.trim()
    && !!this.frecuenciaIa.trim()
    && !!this.nivelAutomatizacionIa.trim()
    && !!this.tipoMaterialIa.trim()
    && !!this.inputIa.trim()
    && !!this.outputIa.trim();
    

      default:
        return true;
    }
  }

  get formularioValido(): boolean {
    return this.baseValida && this.serviceFieldsValid;
  }

  get ayudaFormulario(): string {
  if (this.formularioValido) return '';

  if (!this.nombre.trim()) {
    return 'Completa tu nombre para preparar la solicitud.';
  }

  if (!this.isEmailValid) {
    return 'Ingresa un correo válido para poder responderte.';
  }

  if (!this.telefonoValido) {
    return 'Ingresa un WhatsApp válido para coordinar el siguiente paso.';
  }

  if (!this.descripcionValida) {
    return 'Agrega una descripción de mínimo 20 caracteres para entender el caso.';
  }

  if (!this.serviceFieldsValid) {
    switch (this.serviceKey) {
      case 'fix':
        return 'Completa los datos del problema, evidencia, acceso e impacto actual.';
      case 'api':
        return 'Completa origen, destino, documentación, autenticación y acción esperada.';
      case 'landing':
        return 'Completa objetivo, CTA, contenido, material visual y conversión buscada.';
      case 'dashboard':
        return 'Completa métricas, fuente de datos, frecuencia y uso principal del panel.';
      case 'ia':
        return 'Este servicio estará disponible más adelante. Por ahora puedes revisar otro servicio Express.';
      case 'general':
        return 'Selecciona el tipo de necesidad y el impacto actual.';
      default:
        return 'Completa los campos obligatorios para abrir WhatsApp.';
    }
  }

  return 'Completa los campos obligatorios para abrir WhatsApp.';
}

  // ===============================
  // MENSAJE WHATSAPP
  // ===============================
  get mensajeWhatsApp(): string {
    const lines: string[] = [
      'Hola Bastián, quiero revisar si mi caso califica como *Servicio Express*.',      '',
      `*Servicio:* ${this.serviceLabel}`,
      `*Nombre:* ${this.nombre.trim()}`,
      `*Correo:* ${this.email.trim()}`,
      `*WhatsApp:* ${this.telefono.trim()}`,
      `*Proyecto / empresa:* ${this.empresaProyecto.trim() || 'No indicado'}`,
      `*Urgencia:* ${this.urgencia}`,
      `*Prefiere llamada breve:* ${this.necesitaReunion}`,
      ''
    ];

    switch (this.serviceKey) {
    case 'fix':
      lines.push(
        '*Datos del caso fix:*',
        `*Stack:* ${this.stack.trim()}`,
        `*Qué está fallando:* ${this.problemaVisible.trim()}`,
        `*Evidencia disponible:* ${this.evidenciaDisponible.trim()}`,
        `*Acceso disponible si hace falta:* ${this.accesoDisponibleFix.trim()}`,
        `*Impacto actual:* ${this.impactoActual.trim()}`,
        `*Detalle adicional:* ${this.detalleAdicionalFix.trim() || 'No indicado'}`,
        ''
      );
      break;

case 'api':
  lines.push(
    '*Datos del caso API:*',
    `*Sistema origen:* ${this.sistemaOrigenApi.trim()}`,
    `*Sistema destino:* ${this.sistemaDestinoApi.trim()}`,
    `*Documentación disponible:* ${this.documentacionApi.trim()}`,
    `*Autenticación:* ${this.autenticacionApi.trim()}`,
    `*Acción esperada:* ${this.accionEsperadaApi.trim()}`,
    ''
  );
  break;

  case 'landing':
    lines.push(
      '*Datos del caso landing:*',
      `*Objetivo:* ${this.objetivoLanding.trim()}`,
      `*CTA principal:* ${this.ctaLanding.trim()}`,
      `*Estado del contenido:* ${this.estadoContenidoLanding.trim()}`,
      `*Material visual disponible:* ${this.materialVisualLanding.trim()}`,
      `*Tipo de conversión buscada:* ${this.tipoConversionLanding.trim()}`,
      `*Referencia visual:* ${this.referenciaVisualLanding.trim() || 'No indicada'}`,
      ''
    );
    break;

    case 'dashboard':
      lines.push(
        '*Datos del caso panel interno:*',
        `*Métricas principales:* ${this.metricasDashboard.trim()}`,
        `*Fuente de datos:* ${this.fuenteDashboard.trim()}`,
        `*Usuarios del panel:* ${this.usuariosDashboard.trim() || 'No indicado'}`,
        `*Frecuencia de actualización:* ${this.frecuenciaDashboard.trim()}`,
        `*Uso principal:* ${this.usoDashboard.trim()}`,
        ''
      );
      break;

  case 'ia':
    lines.push(
      '*Datos del caso IA:*',
      `*Tarea manual actual:* ${this.tareaIa.trim()}`,
      `*Frecuencia de la tarea:* ${this.frecuenciaIa.trim()}`,
      `*Nivel de automatización esperado:* ${this.nivelAutomatizacionIa.trim()}`,
      `*Tipo de material que entra:* ${this.tipoMaterialIa.trim()}`,
      `*Input esperado:* ${this.inputIa.trim()}`,
      `*Output esperado:* ${this.outputIa.trim()}`,
      ''
    );
    break;

    case 'general':
    lines.push(
    '*Datos del caso general:*',
    `*Tipo de necesidad:* ${this.tipoNecesidadGeneral.trim()}`,
    `*Impacto actual:* ${this.impactoActualGeneral.trim()}`,
    ''
  );
  break;
    }

    lines.push(
      '*Descripción del problema / idea:*',
      this.descripcion.trim(),
      '',
      '— Enviado desde tu portafolio web.'
    );

    return lines.join('\n');
  }

  // ===============================
  // ACCIONES
  // ===============================
enviarWhatsApp(): void {
  if (!this.formularioValido) return;

  this.analytics.track('express_whatsapp_open', {
    module: 'express',
    service: this.serviceKey,
    urgency: this.urgencia,
    meetingPreference: this.necesitaReunion
  });

  const url = `https://wa.me/${this.numeroWhatsApp}?text=${encodeURIComponent(this.mensajeWhatsApp)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  this.cerrarModal();
}

abrirCalendly(): void {
  this.analytics.track('express_calendly_open', {
    module: 'express',
    service: this.serviceKey,
    source: 'express_modal'
  });

  window.open(this.calendlyUrl, '_blank', 'noopener,noreferrer');
}

  cerrarModal(): void {
    this.cerrar.emit();
  }
}