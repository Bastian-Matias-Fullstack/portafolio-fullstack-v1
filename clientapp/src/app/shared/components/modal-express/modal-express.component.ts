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
@Input() source = 'express_modal';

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
  whatsappFallbackMessage = '';
  solicitudCopiada = false;
  // ===============================
  // CAMPOS DINÁMICOS POR SERVICIO
  // ===============================
  // FIX
// FIX
  stack = '';
  problemaVisible = '';
  evidenciaDisponible = '';
  accesoDisponibleFix = '';
  impactoActual = '';
  frecuenciaProblemaFix = '';
  detalleAdicionalFix = '';

  // API
// API
  sistemaOrigenApi = '';
  sistemaDestinoApi = '';
  documentacionApi = '';
  autenticacionApi = '';
  ambientePruebaApi = '';
  accionEsperadaApi = '';

  // LANDING
  objetivoLanding = '';
  ctaLanding = '';
  estadoContenidoLanding = '';
  materialVisualLanding = '';
  tipoPaginaLanding = '';
  tipoConversionLanding = '';
  referenciaVisualLanding = '';

  // DASHBOARD
  metricasDashboard = '';
  fuenteDashboard = '';
  usuariosDashboard = '';
  frecuenciaDashboard = '';
  usoDashboard = '';
  tipoAccionDashboard = '';

  // IA
  tareaIa = '';
  frecuenciaIa = '';
  nivelAutomatizacionIa = '';
  tipoMaterialIa = '';
  rolIa = '';
  inputIa = '';
  outputIa = '';

  // GENERAL
  tipoNecesidadGeneral = '';
  impactoActualGeneral = '';

  // ===============================
  // CONFIG
  // ===============================
  private readonly numeroWhatsApp = '56940095052';
  get numeroWhatsAppLegible(): string {
  const compact = this.numeroWhatsApp.replace(/\D/g, '');

  if (compact.startsWith('569') && compact.length === 11) {
    return `+56 9 ${compact.slice(3, 7)} ${compact.slice(7)}`;
  }

  return `+${compact}`;
}
  private readonly calendlyUrl = 'https://calendly.com/bastian-dev-fullstack-mzjy/30min';
  mensajeWhatsAppGenerado = '';
  whatsappUrl = '';
  whatsappFallbackVisible = false;
  whatsappBlockedLikely = false;
  copySuccess = false;
  copyError = false;
  numeroCopiado = false;
  numeroCopyError = false;
// ===============================
// VALIDACIÓN DE CALIDAD DE TEXTO
// ===============================
private cleanText(value: string): string {
  return (value || '').trim().replace(/\s+/g, ' ');
}

private countLetters(value: string): number {
  return (value.match(/[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/g) || []).length;
}

private countDigits(value: string): number {
  return (value.match(/\d/g) || []).length;
}

private countSymbols(value: string): number {
  return (value.match(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ0-9\s.,;:()/#@+\-_]/g) || []).length;
}

private hasMinimumLetters(value: string, minLetters: number): boolean {
  return this.countLetters(value) >= minLetters;
}

private hasTooManySymbols(value: string): boolean {
  const text = this.cleanText(value);
  if (!text) return false;

  const symbols = this.countSymbols(text);
  const maxAllowed = Math.max(6, Math.floor(text.length * 0.22));

  return symbols > maxAllowed;
}

private hasSuspiciousRepetition(value: string): boolean {
  const text = this.cleanText(value).toLowerCase();
  if (text.length < 12) return false;

  return /(.)\1{5,}/.test(text) || /(.{2,5})\1{4,}/.test(text);
}

private hasEnoughWords(value: string, minWords: number): boolean {
  const words = this.cleanText(value)
    .split(' ')
    .filter(word => word.length >= 2 && this.hasMinimumLetters(word, 1));

  return words.length >= minWords;
}

private normalizeForValidation(value: string): string {
  return this.cleanText(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

private containsGeneratedRequestTemplate(value: string): boolean {
  const text = this.normalizeForValidation(value)
    .replace(/[*_`~]/g, ' ')
    .replace(/\s+/g, ' ');

  const strongFragments = [
    'hola bastian, quiero revisar',
    'quiero revisar si mi caso califica',
    'enviado desde tu portafolio web',
    'descripcion del problema / idea',
    'datos del caso api',
    'datos del caso fix',
    'datos del caso dashboard',
    'datos del caso general',
    'datos del caso landing',
    'datos del caso automatizacion'
  ];

  if (strongFragments.some(fragment => text.includes(fragment))) {
    return true;
  }

  const weakFragments = [
    'servicio:',
    'nombre:',
    'correo:',
    'whatsapp:',
    'proyecto / empresa:',
    'urgencia:',
    'prefiere llamada breve:',
    'datos del caso',
    'descripcion del problema'
  ];

  const weakHits = weakFragments.filter(fragment => text.includes(fragment)).length;

  return weakHits >= 3;
}

private hasLongNonsenseToken(value: string): boolean {
  const tokens = this.cleanText(value).split(/\s+/).filter(Boolean);

  return tokens.some(token => {
    const compact = token.replace(/[.,;:()/#@+\-_]/g, '');
    const letters = this.countLetters(compact);

    if (compact.length < 24) return false;

    const vowels = (compact.match(/[aeiouáéíóúAEIOUÁÉÍÓÚ]/g) || []).length;
    const vowelRatio = letters > 0 ? vowels / letters : 0;

    const hasVeryLongConsonantRun =
      /[bcdfghjklmnñpqrstvwxyzBCDFGHJKLMNÑPQRSTVWXYZ]{8,}/.test(compact);

    return letters >= 18 && (
      vowelRatio < 0.22 ||
      hasVeryLongConsonantRun ||
      compact.length >= 34
    );
  });
}

private hasRepeatedChunk(value: string): boolean {
  const text = this.cleanText(value).toLowerCase();

  return /(.{3,8})\1{3,}/.test(text)
    || /(.{9,24})\1{2,}/.test(text);
}

private hasBadLetterSymbolBalance(value: string): boolean {
  const text = this.cleanText(value);
  if (!text || text.length < 12) return false;

  const letters = this.countLetters(text);
  const digits = this.countDigits(text);
  const symbols = this.countSymbols(text);

  const usefulChars = letters + digits;
  const symbolRatio = symbols / text.length;

  return usefulChars < 2 || symbolRatio > 0.16;
}

private hasExcessivePunctuationRun(value: string): boolean {
  const text = this.cleanText(value);

  return /[{}[\]¿¡¨´`^~|\\]{3,}/.test(text)
    || /[^\w\sáéíóúÁÉÍÓÚñÑüÜ]{8,}/.test(text);
}

private hasRepeatedSignificantPhrase(value: string): boolean {
  const normalized = this.normalizeForValidation(value)
    .replace(/[^a-z0-9ñ\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normalized) return false;

  const words = normalized
    .split(' ')
    .filter(word => word.length >= 3);

  if (words.length < 8) return false;

  for (let size = 3; size <= 6; size++) {
    const phrases = new Map<string, number>();

    for (let index = 0; index <= words.length - size; index++) {
      const phrase = words.slice(index, index + size).join(' ');

      if (phrase.length < 14) continue;

      const count = (phrases.get(phrase) || 0) + 1;
      phrases.set(phrase, count);

      if (count >= 3) {
        return true;
      }
    }
  }

  return false;
}

private isMeaningfulText(value: string, options: {
  minLength: number;
  minLetters: number;
  minWords?: number;
}): boolean {
  const text = this.cleanText(value);

  if (text.length < options.minLength) return false;
  if (this.containsGeneratedRequestTemplate(text)) return false;
  if (!this.hasMinimumLetters(text, options.minLetters)) return false;
  if (options.minWords && !this.hasEnoughWords(text, options.minWords)) return false;
  if (this.hasTooManySymbols(text)) return false;
  if (this.hasBadLetterSymbolBalance(text)) return false;
  if (this.hasExcessivePunctuationRun(text)) return false;
  if (this.hasSuspiciousRepetition(text)) return false;
  if (this.hasRepeatedChunk(text)) return false;
  if (this.hasLongNonsenseToken(text)) return false;
  if (this.hasRepeatedSignificantPhrase(text)) return false;

  return true;
}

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
  if (this.serviceKey === 'general' && this.source === 'diagnostic_express_block') {
    return 'Diagnóstico Express';
  }

  const labels: Record<ServiceKey, string> = {
    general: 'Caso Express',
    fix: 'Arreglo urgente de sistema',
    api: 'Integración / API puntual',
    landing: 'Landing Page Express',
    dashboard: 'Panel interno express',
    ia: 'Automatización / IA asistida'
  };

  return labels[this.serviceKey];
}

  // ===============================
  // VALIDACIONES
  // ===============================
get nombreValido(): boolean {
  const nombre = this.cleanText(this.nombre);

  if (nombre.length < 2 || nombre.length > 60) return false;
  if (this.containsGeneratedRequestTemplate(nombre)) return false;
  if (this.hasTooManySymbols(nombre)) return false;
  if (this.hasExcessivePunctuationRun(nombre)) return false;
  if (this.hasRepeatedChunk(nombre)) return false;
  if (this.hasLongNonsenseToken(nombre)) return false;

  return /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+(?:[\s'-][a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+){0,4}$/.test(nombre);
}

get isEmailValid(): boolean {
  const email = this.email.trim();

  if (email.length < 6 || email.length > 120) return false;
  if (email.includes('..')) return false;

  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

get telefonoValido(): boolean {
  const telefono = this.telefono.trim();
  const digits = this.countDigits(telefono);

  return /^[+\d\s()-]+$/.test(telefono)
    && digits >= 9
    && digits <= 15;
}

get descripcionValida(): boolean {
  return this.isMeaningfulText(this.descripcion, {
    minLength: 20,
    minLetters: 12,
    minWords: 4
  });
}

get baseValida(): boolean {
  return this.nombreValido
    && this.isEmailValid
    && this.telefonoValido
    && this.empresaProyectoValida
    && this.descripcionValida;
}

get nombreError(): string {
  if (!this.nombre.trim()) {
    return 'Ingresa tu nombre.';
  }

  if (!this.nombreValido) {
    return 'Ingresa un nombre válido, no solo números o símbolos.';
  }

  return '';
}

get empresaProyectoValida(): boolean {
  if (!this.empresaProyecto.trim()) {
    return true;
  }

  return this.isMeaningfulText(this.empresaProyecto, {
    minLength: 2,
    minLetters: 2
  });
}

get empresaProyectoError(): string {
  if (!this.empresaProyecto.trim()) {
    return '';
  }

  if (!this.empresaProyectoValida) {
    return 'Ingresa un proyecto o empresa válido, no solo números o símbolos.';
  }

  return '';
}

get emailError(): string {
  if (!this.email.trim()) {
    return 'Ingresa tu correo.';
  }

  if (!this.isEmailValid) {
    return 'Ingresa un correo válido, por ejemplo nombre@empresa.com.';
  }

  return '';
}

get telefonoError(): string {
  if (!this.telefono.trim()) {
    return 'Ingresa tu WhatsApp.';
  }

  if (!this.telefonoValido) {
return 'Ingresa un WhatsApp válido: usa solo números, espacios, +, paréntesis o guiones. Debe tener entre 9 y 15 dígitos.';  }

  return '';
}

get descripcionError(): string {
  if (!this.descripcion.trim()) {
    return 'Describe brevemente el problema o la idea.';
  }

  if (!this.descripcionValida) {
    return 'Describe el caso con más contexto: mínimo 4 palabras reales y evita texto repetitivo o símbolos sin sentido.';
  }

  return '';
}

get stackValido(): boolean {
  return this.isMeaningfulText(this.stack, {
    minLength: 3,
    minLetters: 2,
    minWords: 1
  });
}

get problemaVisibleValido(): boolean {
  return this.isMeaningfulText(this.problemaVisible, {
    minLength: 8,
    minLetters: 5,
    minWords: 2
  });
}

get detalleAdicionalFixValido(): boolean {
  if (!this.detalleAdicionalFix.trim()) {
    return true;
  }

  return this.isMeaningfulText(this.detalleAdicionalFix, {
    minLength: 8,
    minLetters: 5,
    minWords: 2
  });
}

get stackError(): string {
  if (!this.stack.trim()) {
    return 'Indica el stack actual del sistema.';
  }

  if (!this.stackValido) {
    return 'Indica un stack válido, por ejemplo: .NET, Angular, SQL Server.';
  }

  return '';
}

get problemaVisibleError(): string {
  if (!this.problemaVisible.trim()) {
    return 'Describe qué está fallando.';
  }

  if (!this.problemaVisibleValido) {
    return 'Describe el problema con más contexto, no solo símbolos o texto repetitivo.';
  }

  return '';
}

get detalleAdicionalFixError(): string {
  if (!this.detalleAdicionalFix.trim()) {
    return '';
  }


  if (!this.detalleAdicionalFixValido) {
    return 'El detalle adicional debe tener contexto real o puedes dejarlo vacío.';
  }

  return '';
}

get sistemaOrigenApiValido(): boolean {
  return this.isMeaningfulText(this.sistemaOrigenApi, {
    minLength: 3,
    minLetters: 2,
    minWords: 1
  });
}

get sistemaDestinoApiValido(): boolean {
  return this.isMeaningfulText(this.sistemaDestinoApi, {
    minLength: 3,
    minLetters: 2,
    minWords: 1
  });
}

get sistemaOrigenApiError(): string {
  if (!this.sistemaOrigenApi.trim()) {
    return 'Indica el sistema origen.';
  }

  if (!this.sistemaOrigenApiValido) {
    return 'Indica un sistema origen válido, por ejemplo: formulario web, ERP, CRM o sistema interno.';
  }

  return '';
}

get sistemaDestinoApiError(): string {
  if (!this.sistemaDestinoApi.trim()) {
    return 'Indica el sistema destino.';
  }

  if (!this.sistemaDestinoApiValido) {
    return 'Indica un sistema destino válido, por ejemplo: API externa, CRM, webhook o servicio tercero.';
  }

  return '';
}
get objetivoLandingValido(): boolean {
  return this.isMeaningfulText(this.objetivoLanding, {
    minLength: 8,
    minLetters: 5,
    minWords: 2
  });
}

get ctaLandingValido(): boolean {
  return this.isMeaningfulText(this.ctaLanding, {
    minLength: 3,
    minLetters: 2,
    minWords: 1
  });
}

get referenciaVisualLandingValida(): boolean {
  if (!this.referenciaVisualLanding.trim()) {
    return true;
  }

  return this.isMeaningfulText(this.referenciaVisualLanding, {
    minLength: 8,
    minLetters: 5,
    minWords: 2
  });
}

get objetivoLandingError(): string {
  if (!this.objetivoLanding.trim()) {
    return 'Indica el objetivo de la landing.';
  }

  if (!this.objetivoLandingValido) {
    return 'Describe un objetivo válido, por ejemplo: captar leads, vender un servicio o validar una oferta.';
  }

  return '';
}

get ctaLandingError(): string {
  if (!this.ctaLanding.trim()) {
    return 'Indica el CTA principal.';
  }

  if (!this.ctaLandingValido) {
    return 'Indica un CTA válido, por ejemplo: WhatsApp, formulario, agendar reunión o comprar.';
  }

  return '';
}

get referenciaVisualLandingError(): string {
  if (!this.referenciaVisualLanding.trim()) {
    return '';
  }

  if (!this.referenciaVisualLandingValida) {
    return 'La referencia visual debe tener contexto real o puedes dejarla vacía.';
  }

  return '';
}

get metricasDashboardValido(): boolean {
  return this.isMeaningfulText(this.metricasDashboard, {
    minLength: 5,
    minLetters: 4,
    minWords: 1
  });
}

get fuenteDashboardValida(): boolean {
  return this.isMeaningfulText(this.fuenteDashboard, {
    minLength: 3,
    minLetters: 2,
    minWords: 1
  });
}

get usuariosDashboardValido(): boolean {
  if (!this.usuariosDashboard.trim()) {
    return true;
  }

  return this.isMeaningfulText(this.usuariosDashboard, {
    minLength: 3,
    minLetters: 2,
    minWords: 1
  });
}

get metricasDashboardError(): string {
  if (!this.metricasDashboard.trim()) {
    return 'Indica las métricas principales del dashboard.';
  }

  if (!this.metricasDashboardValido) {
    return 'Indica métricas válidas, por ejemplo: ventas, tickets, estados o indicadores.';
  }

  return '';
}

get fuenteDashboardError(): string {
  if (!this.fuenteDashboard.trim()) {
    return 'Indica la fuente de datos.';
  }

  if (!this.fuenteDashboardValida) {
    return 'Indica una fuente válida, por ejemplo: Excel, API, SQL, CRM o datos simulados.';
  }

  return '';
}

get usuariosDashboardError(): string {
  if (!this.usuariosDashboard.trim()) {
    return '';
  }

  if (!this.usuariosDashboardValido) {
    return 'Indica usuarios válidos, por ejemplo: equipo interno, supervisor, gerencia o solo yo.';
  }

  return '';
}

get tareaIaValida(): boolean {
  return this.isMeaningfulText(this.tareaIa, {
    minLength: 8,
    minLetters: 5,
    minWords: 2
  });
}

get inputIaValido(): boolean {
  return this.isMeaningfulText(this.inputIa, {
    minLength: 3,
    minLetters: 2,
    minWords: 1
  });
}

get outputIaValido(): boolean {
  return this.isMeaningfulText(this.outputIa, {
    minLength: 3,
    minLetters: 2,
    minWords: 1
  });
}

get tareaIaError(): string {
  if (!this.tareaIa.trim()) {
    return 'Indica la tarea manual que quieres apoyar o automatizar.';
  }

  if (!this.tareaIaValida) {
    return 'Describe una tarea válida, por ejemplo: clasificar correos, resumir documentos o extraer información.';
  }

  return '';
}

get inputIaError(): string {
  if (!this.inputIa.trim()) {
    return 'Indica qué material entra al flujo.';
  }

  if (!this.inputIaValido) {
    return 'Indica un input válido, por ejemplo: texto, formulario, documento, correo o datos.';
  }

  return '';
}

get outputIaError(): string {
  if (!this.outputIa.trim()) {
    return 'Indica qué resultado esperas obtener.';
  }

  if (!this.outputIaValido) {
    return 'Indica un output válido, por ejemplo: resumen, clasificación, respuesta o alerta.';
  }

  return '';
}




  get serviceFieldsValid(): boolean {
    switch (this.serviceKey) {
  case 'fix':
  return this.stackValido
    && this.problemaVisibleValido
    && !!this.evidenciaDisponible.trim()
    && !!this.accesoDisponibleFix.trim()
    && !!this.impactoActual.trim()
    && !!this.frecuenciaProblemaFix.trim()
    && this.detalleAdicionalFixValido;

  case 'general':
  return !!this.tipoNecesidadGeneral.trim()
    && !!this.impactoActualGeneral.trim();

case 'api':
  return this.sistemaOrigenApiValido
    && this.sistemaDestinoApiValido
    && !!this.documentacionApi.trim()
    && !!this.autenticacionApi.trim()
    && !!this.ambientePruebaApi.trim()
    && !!this.accionEsperadaApi.trim();

case 'landing':
  return this.objetivoLandingValido
    && this.ctaLandingValido
    && !!this.estadoContenidoLanding.trim()
    && !!this.materialVisualLanding.trim()
    && !!this.tipoPaginaLanding.trim()
    && !!this.tipoConversionLanding.trim()
    && this.referenciaVisualLandingValida;

case 'dashboard':
  return this.metricasDashboardValido
    && this.fuenteDashboardValida
    && this.usuariosDashboardValido
    && !!this.frecuenciaDashboard.trim()
    && !!this.usoDashboard.trim()
    && !!this.tipoAccionDashboard.trim();

case 'ia':
  return this.tareaIaValida
    && !!this.frecuenciaIa.trim()
    && !!this.nivelAutomatizacionIa.trim()
    && !!this.tipoMaterialIa.trim()
    && !!this.rolIa.trim()
    && this.inputIaValido
    && this.outputIaValido;


      default:
        return true;
    }
  }

  get formularioValido(): boolean {
    return this.baseValida && this.serviceFieldsValid;
  }

  get ayudaFormulario(): string {
  if (this.formularioValido) return '';

if (this.nombreError) {
  return this.nombreError;
}

if (this.emailError) {
  return this.emailError;
}

if (this.telefonoError) {
  return this.telefonoError;
}

if (this.empresaProyectoError) {
  return this.empresaProyectoError;
}

if (this.descripcionError) {
  return this.descripcionError;
}

  if (!this.serviceFieldsValid) {
    switch (this.serviceKey) {
    case 'fix':
  if (this.stackError) return this.stackError;
  if (this.problemaVisibleError) return this.problemaVisibleError;
  if (!this.evidenciaDisponible.trim()) return 'Selecciona la evidencia disponible.';
  if (!this.accesoDisponibleFix.trim()) return 'Selecciona el tipo de acceso disponible.';
  if (!this.impactoActual.trim()) return 'Selecciona el impacto actual del problema.';
  if (!this.frecuenciaProblemaFix.trim()) return 'Indica si el problema pasa siempre o solo a veces.';
  if (this.detalleAdicionalFixError) return this.detalleAdicionalFixError;

  return 'Completa los datos del caso Fix.';
      case 'api':
  if (this.sistemaOrigenApiError) return this.sistemaOrigenApiError;
  if (this.sistemaDestinoApiError) return this.sistemaDestinoApiError;
  if (!this.documentacionApi.trim()) return 'Selecciona si existe documentación de la API o integración.';
  if (!this.autenticacionApi.trim()) return 'Selecciona el tipo de autenticación.';
  if (!this.ambientePruebaApi.trim()) return 'Selecciona si existe ambiente o credenciales de prueba.';
  if (!this.accionEsperadaApi.trim()) return 'Selecciona la acción esperada de la integración.';

  return 'Completa los datos del caso API / Integración.';
      case 'landing':
  if (this.objetivoLandingError) return this.objetivoLandingError;
  if (this.ctaLandingError) return this.ctaLandingError;
  if (!this.estadoContenidoLanding.trim()) return 'Selecciona el estado del contenido.';
  if (!this.materialVisualLanding.trim()) return 'Selecciona el material visual disponible.';
  if (!this.tipoPaginaLanding.trim()) return 'Selecciona el tipo de página o alcance.';
  if (!this.tipoConversionLanding.trim()) return 'Selecciona el tipo de conversión buscada.';
  if (this.referenciaVisualLandingError) return this.referenciaVisualLandingError;

  return 'Completa los datos del caso Landing Express.';
      case 'dashboard':
  if (this.metricasDashboardError) return this.metricasDashboardError;
  if (this.fuenteDashboardError) return this.fuenteDashboardError;
  if (this.usuariosDashboardError) return this.usuariosDashboardError;
  if (!this.frecuenciaDashboard.trim()) return 'Selecciona la frecuencia de actualización.';
  if (!this.usoDashboard.trim()) return 'Selecciona el uso principal del dashboard.';
  if (!this.tipoAccionDashboard.trim()) return 'Indica si el dashboard solo visualizará o también editará datos.';

  return 'Completa los datos del caso Dashboard.';
case 'ia':
  if (this.tareaIaError) return this.tareaIaError;
  if (!this.frecuenciaIa.trim()) return 'Selecciona la frecuencia de la tarea.';
  if (!this.nivelAutomatizacionIa.trim()) return 'Selecciona el nivel de automatización esperado.';
  if (!this.tipoMaterialIa.trim()) return 'Selecciona el tipo de material que entra.';
  if (!this.rolIa.trim()) return 'Selecciona el rol esperado de la IA.';
  if (this.inputIaError) return this.inputIaError;
  if (this.outputIaError) return this.outputIaError;

  return 'Completa los datos del caso Automatización / IA.';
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
  `*Pasa siempre o solo a veces:* ${this.frecuenciaProblemaFix.trim()}`,
  `*Detalle adicional:* ${this.detalleAdicionalFix.trim() || 'No indicado'}`,
  ''
);
      break;

case 'api':
lines.push(
  '*Datos del caso API / Integración:*',
  `*Sistema origen:* ${this.sistemaOrigenApi.trim()}`,
  `*Sistema destino:* ${this.sistemaDestinoApi.trim()}`,
  `*Documentación disponible:* ${this.documentacionApi.trim()}`,
  `*Autenticación:* ${this.autenticacionApi.trim()}`,
  `*Ambiente o credenciales de prueba:* ${this.ambientePruebaApi.trim()}`,
  `*Acción esperada:* ${this.accionEsperadaApi.trim()}`,
  ''
);
  break;

  case 'landing':
  lines.push(
    '*Datos del caso Landing:*',
    `*Objetivo:* ${this.objetivoLanding.trim()}`,
    `*CTA principal:* ${this.ctaLanding.trim()}`,
    `*Estado del contenido:* ${this.estadoContenidoLanding.trim()}`,
    `*Material visual disponible:* ${this.materialVisualLanding.trim()}`,
    `*Tipo de página / alcance:* ${this.tipoPaginaLanding.trim()}`,
    `*Tipo de conversión buscada:* ${this.tipoConversionLanding.trim()}`,
    `*Referencia visual:* ${this.referenciaVisualLanding.trim() || 'No indicada'}`,
    ''
  );
    break;

    case 'dashboard':
    lines.push(
      '*Datos del caso Dashboard:*',
      `*Métricas principales:* ${this.metricasDashboard.trim()}`,
      `*Fuente de datos:* ${this.fuenteDashboard.trim()}`,
      `*Usuarios del dashboard:* ${this.usuariosDashboard.trim() || 'No indicado'}`,
      `*Frecuencia de actualización:* ${this.frecuenciaDashboard.trim()}`,
      `*Uso principal:* ${this.usoDashboard.trim()}`,
      `*Solo visualizar o también editar:* ${this.tipoAccionDashboard.trim()}`,
      ''
    );
      break;

  case 'ia':
    lines.push(
  '*Datos del caso Automatización / IA:*',
  `*Tarea manual actual:* ${this.tareaIa.trim()}`,
  `*Frecuencia de la tarea:* ${this.frecuenciaIa.trim()}`,
  `*Nivel de automatización esperado:* ${this.nivelAutomatizacionIa.trim()}`,
  `*Tipo de material que entra:* ${this.tipoMaterialIa.trim()}`,
  `*Rol esperado de la IA:* ${this.rolIa.trim()}`,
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

  private getNeedTypeForAnalytics(): string {
  switch (this.serviceKey) {
    case 'fix':
      return this.impactoActual || this.frecuenciaProblemaFix || 'fix';

    case 'api':
      return this.accionEsperadaApi || 'api';

    case 'landing':
      return this.tipoConversionLanding || this.tipoPaginaLanding || 'landing';

    case 'dashboard':
      return this.tipoAccionDashboard || this.usoDashboard || 'dashboard';

    case 'ia':
      return this.rolIa || this.nivelAutomatizacionIa || 'ia';

    case 'general':
      if (this.source === 'diagnostic_express_block') {
        return 'diagnostic';
      }

      return this.tipoNecesidadGeneral || 'general';

    default:
      return this.serviceKey;
  }
}

  // ===============================
  // ACCIONES
  // ===============================
enviarWhatsApp(): void {
  if (!this.formularioValido) return;

  this.mensajeWhatsAppGenerado = this.mensajeWhatsApp;
  this.whatsappUrl = `https://wa.me/${this.numeroWhatsApp}?text=${encodeURIComponent(this.mensajeWhatsAppGenerado)}`;

  this.whatsappFallbackVisible = true;
  this.whatsappBlockedLikely = false;
  this.copySuccess = false;
  this.copyError = false;
  this.numeroCopiado = false;
  this.numeroCopyError = false;

  this.analytics.track('express_whatsapp_open', {
    module: 'express',
    service: this.serviceKey,
    urgency: this.urgencia,
    meetingPreference: this.necesitaReunion,
    source: 'express_modal'
  });

  const opened = window.open(this.whatsappUrl, '_blank');

  if (opened) {
    opened.opener = null;
    return;
  }

  this.whatsappBlockedLikely = true;

  this.analytics.track('express_whatsapp_blocked_likely', {
    module: 'express',
    service: this.serviceKey,
    urgency: this.urgencia,
    meetingPreference: this.necesitaReunion,
    source: 'express_modal'
  });
}

abrirCalendly(): void {
  this.analytics.track('express_calendly_open', {
    module: 'express',
    source: this.source,
    service: this.serviceKey,
    urgency: this.urgencia,
    needType: this.getNeedTypeForAnalytics()
  });

  window.open(this.calendlyUrl, '_blank', 'noopener,noreferrer');
}
trackWhatsAppManualOpen(): void {
  this.analytics.track('express_whatsapp_manual_open', {
    module: 'express',
    source: this.source,
    service: this.serviceKey,
    urgency: this.urgencia,
    needType: this.getNeedTypeForAnalytics()
  });
}
async copiarSolicitud(): Promise<void> {
  if (!this.formularioValido) return;

  this.copySuccess = false;
  this.copyError = false;
  this.whatsappFallbackMessage = '';

  const text = this.mensajeWhatsAppGenerado || this.mensajeWhatsApp;
  const copied = this.copyWithFallback(text);

  this.copySuccess = copied;
  this.copyError = !copied;
  this.solicitudCopiada = copied;

  this.whatsappFallbackMessage = copied
    ? 'Solicitud copiada. Ahora puedes pegarla en WhatsApp o enviarla por el canal que prefieras.'
    : 'No pude copiar automáticamente. Selecciona el texto manualmente o intenta abrir WhatsApp nuevamente.';

  this.analytics.track('express_request_copy', {
    module: 'express',
    source: this.source,
    service: this.serviceKey,
    urgency: this.urgencia,
    needType: this.getNeedTypeForAnalytics()
  });
}
copiarNumero(): void {
  this.numeroCopiado = false;
  this.numeroCopyError = false;

  const copied = this.copyWithFallback(this.numeroWhatsAppLegible);

  this.numeroCopiado = copied;
  this.numeroCopyError = !copied;

  this.analytics.track('express_phone_copy', {
    module: 'express',
    source: this.source,
    service: this.serviceKey,
    urgency: this.urgencia,
    needType: this.getNeedTypeForAnalytics()
  });
}
private copyWithFallback(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';

    document.body.appendChild(textarea);
    textarea.select();

    const successful = document.execCommand('copy');
    document.body.removeChild(textarea);

    return successful;
  } catch {
    return false;
  }
}





  cerrarModal(): void {
    this.cerrar.emit();
  }
}
