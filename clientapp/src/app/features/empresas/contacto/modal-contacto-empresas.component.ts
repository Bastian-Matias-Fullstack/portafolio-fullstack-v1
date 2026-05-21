import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AnalyticsService } from '../../../core/services/analytics.service';

@Component({
  selector: 'app-modal-contacto-empresas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-contacto-empresas.component.html',
  styleUrls: ['./modal-contacto-empresas.component.css']
})
export class ModalContactoEmpresasComponent {
  constructor(private analytics: AnalyticsService) {}

  @Input() source = 'empresas_whatsapp';
  @Output() cerrar = new EventEmitter<void>();

  nombre = '';
  empresaProyecto = '';
  tipoNecesidad = '';
  proceso = '';
  manejoActual = '';
  usuarios = '';
  urgencia = '';
  descripcion = '';

  private readonly numeroWhatsApp = '56940095052';
  get numeroWhatsAppLegible(): string {
  const compact = this.numeroWhatsApp.replace(/\D/g, '');

  if (compact.startsWith('569') && compact.length === 11) {
    return `+56 9 ${compact.slice(3, 7)} ${compact.slice(7)}`;
  }

  return `+${compact}`;
}

  mensajeWhatsAppGenerado = '';
  whatsappUrl = '';
  whatsappFallbackVisible = false;
  whatsappBlockedLikely = false;
  copySuccess = false;
  copyError = false;
  numeroCopiado = false;
  numeroCopyError = false;

  readonly tiposNecesidad = [
    'Diagnóstico',
    'MVP interno',
    'Módulo para sistema existente',
    'Dashboard / reportes',
    'Integración',
    'No estoy seguro todavía'
  ];

  readonly procesos = [
    'Operación interna',
    'Solicitudes / casos',
    'Clientes',
    'Ventas',
    'Administración',
    'Reportes',
    'Otro'
  ];

  readonly formasActuales = [
    'Excel',
    'WhatsApp / correo',
    'Sistema antiguo',
    'Manual / papel',
    'ERP / sistema externo',
    'Otro'
  ];

  readonly rangosUsuarios = [
    '1 a 3',
    '4 a 10',
    '11 a 30',
    'Más de 30',
    'No lo sé'
  ];

  readonly urgencias = [
    'Exploratorio',
    'Este mes',
    'Próximos 2-3 meses',
    'Urgente'
  ];

get nombreError(): string {
  const value = this.cleanText(this.nombre);

  if (!value) return 'Indica tu nombre para preparar la solicitud.';
  if (value.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
  if (value.length > 60) return 'El nombre debe tener máximo 60 caracteres.';

  if (!/^[A-Za-zÀ-ÖØ-öø-ÿÑñ'’ -]+$/.test(value)) {
    return 'Ingresa un nombre real, sin números ni símbolos extraños.';
  }

  if (value.split(/\s+/).length > 5) {
    return 'Ingresa solo tu nombre, no una descripción completa.';
  }

  if (
    this.containsGeneratedRequestTemplate(value) ||
    this.hasSuspiciousRepetition(value) ||
    this.hasLongNonsenseToken(value) ||
    this.hasRepeatedChunk(value)
  ) {
    return 'Ingresa un nombre real, no texto repetido ni contenido pegado.';
  }

  return '';
}

get empresaProyectoError(): string {
  const value = this.cleanText(this.empresaProyecto);

  if (!value) {
    return 'Indica el nombre de la empresa, equipo o proyecto.';
  }

  if (value.length < 3) {
    return 'La empresa o proyecto debe tener al menos 3 caracteres.';
  }

  if (value.length > 120) {
    return 'La empresa o proyecto debe tener máximo 120 caracteres.';
  }

  if (!this.isMeaningfulText(value, {
    minLength: 3,
    maxLength: 120,
    minLetters: 2,
    minWords: 1
  })) {
    return 'Ingresa una empresa o proyecto válido, no solo números, símbolos o texto repetido.';
  }

  return '';
}

get tipoNecesidadError(): string {
  return this.tipoNecesidad ? '' : 'Selecciona el tipo de necesidad empresarial.';
}

get procesoError(): string {
  return this.proceso ? '' : 'Selecciona el proceso que quieres ordenar.';
}

get manejoActualError(): string {
  return this.manejoActual ? '' : 'Indica cómo manejan hoy ese proceso.';
}

get usuariosError(): string {
  return this.usuarios ? '' : 'Selecciona la cantidad aproximada de usuarios.';
}

get urgenciaError(): string {
  return this.urgencia ? '' : 'Selecciona la urgencia o etapa del proyecto.';
}

get descripcionError(): string {
  const value = this.cleanText(this.descripcion);

  if (!value) {
    return 'Describe brevemente el contexto del proyecto.';
  }

  if (!this.isMeaningfulText(value, {
    minLength: 20,
    maxLength: 1400,
    minLetters: 12,
    minWords: 4
  })) {
    return 'Describe el contexto con más detalle y evita texto repetitivo, símbolos sin sentido o mensajes pegados.';
  }

  return '';
}

get descripcionValida(): boolean {
  return !this.descripcionError;
}

get formularioValido(): boolean {
  return !this.nombreError
    && !this.empresaProyectoError
    && !this.tipoNecesidadError
    && !this.procesoError
    && !this.manejoActualError
    && !this.usuariosError
    && !this.urgenciaError
    && !this.descripcionError;
}

get ayudaFormulario(): string {
  if (this.formularioValido) return '';

  return this.nombreError
    || this.empresaProyectoError
    || this.tipoNecesidadError
    || this.procesoError
    || this.manejoActualError
    || this.usuariosError
    || this.urgenciaError
    || this.descripcionError
    || 'Completa los campos requeridos.';
}

enviarWhatsApp(): void {
  if (!this.formularioValido) return;

  this.mensajeWhatsAppGenerado = this.buildMensajeWhatsApp();
  this.whatsappUrl = `https://wa.me/${this.numeroWhatsApp}?text=${encodeURIComponent(this.mensajeWhatsAppGenerado)}`;

  this.whatsappFallbackVisible = true;
  this.whatsappBlockedLikely = false;
  this.copySuccess = false;
  this.copyError = false;
  this.numeroCopiado = false;
  this.numeroCopyError = false;

  this.analytics.track('empresas_contact_modal_submit', {
    module: 'empresas',
    source: this.source,
    needType: this.tipoNecesidad,
    urgency: this.urgencia,
    usersRange: this.usuarios
  });

  this.analytics.track('empresas_whatsapp_open', {
    module: 'empresas',
    source: this.source,
    needType: this.tipoNecesidad,
    urgency: this.urgencia,
    usersRange: this.usuarios
  });

  const opened = window.open(this.whatsappUrl, '_blank');

  if (opened) {
    opened.opener = null;
    return;
  }

  this.whatsappBlockedLikely = true;

  this.analytics.track('empresas_whatsapp_blocked_likely', {
    module: 'empresas',
    source: this.source,
    needType: this.tipoNecesidad,
    urgency: this.urgencia,
    usersRange: this.usuarios
  });
}

trackWhatsAppManualOpen(): void {
  this.analytics.track('empresas_whatsapp_manual_open', {
    module: 'empresas',
    source: this.source,
    needType: this.tipoNecesidad,
    urgency: this.urgencia,
    usersRange: this.usuarios
  });
}

copiarSolicitud(): void {
  if (!this.mensajeWhatsAppGenerado && !this.formularioValido) return;

  this.whatsappFallbackVisible = true;
  this.whatsappBlockedLikely = false;
  this.copySuccess = false;
  this.copyError = false;

  const text = this.mensajeWhatsAppGenerado || this.buildMensajeWhatsApp();
  const copied = this.copyWithFallback(text);

  this.copySuccess = copied;
  this.copyError = !copied;

  this.analytics.track('empresas_request_copy', {
    module: 'empresas',
    source: this.source,
    needType: this.tipoNecesidad,
    urgency: this.urgencia,
    usersRange: this.usuarios
  });
}

copiarNumero(): void {
  this.numeroCopiado = false;
  this.numeroCopyError = false;

  const copied = this.copyWithFallback(this.numeroWhatsAppLegible);

  this.numeroCopiado = copied;
  this.numeroCopyError = !copied;

  this.analytics.track('empresas_phone_copy', {
    module: 'empresas',
    source: this.source,
    needType: this.tipoNecesidad,
    urgency: this.urgencia,
    usersRange: this.usuarios
  });
}

private buildMensajeWhatsApp(): string {
  return `Hola Bastián
Vengo desde el módulo Empresas de tu portafolio.

Quiero evaluar una solución interna para mi empresa/equipo.

Datos iniciales:
- Nombre: ${this.cleanText(this.nombre)}
- Empresa / proyecto: ${this.cleanText(this.empresaProyecto)}
- Tipo de necesidad: ${this.tipoNecesidad}
- Proceso que queremos ordenar: ${this.proceso}
- Hoy lo manejamos con: ${this.manejoActual}
- Usuarios aproximados: ${this.usuarios}
- Urgencia: ${this.urgencia}

Descripción breve:
${this.cleanText(this.descripcion)}

Me gustaría revisar si esto corresponde a diagnóstico, MVP, módulo interno, dashboard, integración o una mejora por etapas.`;
}

private copyWithFallback(text: string): boolean {
  if (!text.trim()) return false;

  if (navigator.clipboard?.writeText) {
    try {
      navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback clásico abajo
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';

    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);

    return copied;
  } catch {
    return false;
  }
}

onDescripcionWheel(event: WheelEvent): void {
  const textarea = event.currentTarget as HTMLTextAreaElement | null;

  if (!textarea) return;

  const hasInternalScroll = textarea.scrollHeight > textarea.clientHeight;

  if (!hasInternalScroll) return;

  const delta =
    event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? event.deltaY * 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? event.deltaY * textarea.clientHeight
        : event.deltaY;

  textarea.scrollTop += delta;

  event.preventDefault();
  event.stopPropagation();
}
  cerrarModal(): void {
    this.cerrar.emit();
  }
  private cleanText(value: string): string {
  return (value || '').trim().replace(/\s+/g, ' ');
}

private normalizeForValidation(value: string): string {
  return this.cleanText(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

private countLetters(value: string): number {
  return (value.match(/[A-Za-zÀ-ÖØ-öø-ÿÑñ]/g) ?? []).length;
}

private countSymbols(value: string): number {
  return (value.match(/[^A-Za-zÀ-ÖØ-öø-ÿÑñ0-9\s]/g) ?? []).length;
}

private hasMinimumLetters(value: string, minLetters: number): boolean {
  return this.countLetters(value) >= minLetters;
}

private hasEnoughWords(value: string, minWords: number): boolean {
  return this.cleanText(value)
    .split(/\s+/)
    .filter(word => this.countLetters(word) >= 2)
    .length >= minWords;
}

private hasTooManySymbols(value: string): boolean {
  const clean = this.cleanText(value);
  if (!clean) return false;

  const symbols = this.countSymbols(clean);

  return symbols >= 8 && symbols / clean.length > 0.16;
}

private hasSuspiciousRepetition(value: string): boolean {
  const normalized = this.normalizeForValidation(value);

  if (/([a-z0-9])\1{4,}/i.test(normalized)) return true;
  if (/([^a-z0-9\s])\1{3,}/i.test(normalized)) return true;

  return false;
}

private hasLongNonsenseToken(value: string): boolean {
  const tokens = this.cleanText(value).split(/\s+/);

  return tokens.some(token => {
    const compact = token.replace(/[.,;:!?¡¿()[\]{}'"’`´_\-\\/]/g, '');
    if (compact.length <= 32) return false;

    const letters = this.countLetters(compact);
    const vowels = (compact.match(/[aeiouáéíóúüAEIOUÁÉÍÓÚÜ]/g) ?? []).length;

    return letters >= 24 && vowels / Math.max(letters, 1) < 0.18;
  });
}

private hasRepeatedChunk(value: string): boolean {
  const normalized = this.normalizeForValidation(value).replace(/\s+/g, '');

  if (normalized.length < 18) return false;

  for (let size = 4; size <= 18; size++) {
    const seen = new Map<string, number>();

    for (let i = 0; i <= normalized.length - size; i++) {
      const chunk = normalized.slice(i, i + size);

      if (new Set(chunk).size <= 2) continue;

      const count = (seen.get(chunk) ?? 0) + 1;
      if (count >= 3) return true;

      seen.set(chunk, count);
    }
  }

  return false;
}

private hasBadLetterSymbolBalance(value: string): boolean {
  const clean = this.cleanText(value);
  if (!clean) return false;

  const letters = this.countLetters(clean);
  const symbols = this.countSymbols(clean);
  const digits = (clean.match(/\d/g) ?? []).length;

  if (clean.length >= 8 && letters < 3) return true;
  if (symbols >= 8 && symbols > letters * 0.35) return true;
  if (digits >= 8 && digits > letters * 2) return true;

  return false;
}

private hasExcessivePunctuationRun(value: string): boolean {
  return /[.,;:!?¡¿{}[\]()_+=*\\/|<>~`^´¨-]{5,}/.test(value);
}

private hasRepeatedSignificantPhrase(value: string): boolean {
  const words = this.normalizeForValidation(value)
    .split(/[^a-z0-9]+/)
    .filter(word => word.length >= 3);

  if (words.length < 9) return false;

  for (let phraseSize = 3; phraseSize <= 6; phraseSize++) {
    const counts = new Map<string, number>();

    for (let i = 0; i <= words.length - phraseSize; i++) {
      const phrase = words.slice(i, i + phraseSize).join(' ');
      const count = (counts.get(phrase) ?? 0) + 1;

      if (count >= 3) return true;

      counts.set(phrase, count);
    }
  }

  return false;
}

private containsGeneratedRequestTemplate(value: string): boolean {
  const normalized = this.normalizeForValidation(value);

  const strongFragments = [
    'vengo desde el modulo empresas',
    'vengo desde el modulo express',
    'quiero evaluar una solucion interna',
    'datos iniciales',
    'empresa / proyecto',
    'tipo de necesidad',
    'proceso que queremos ordenar',
    'hoy lo manejamos con',
    'usuarios aproximados',
    'descripcion breve',
    'me gustaria revisar si esto corresponde',
    'diagnostico mvp modulo interno',
    'enviado desde tu portafolio web',
    'quiero revisar si mi caso califica'
  ];

  if (strongFragments.some(fragment => normalized.includes(fragment))) {
    return true;
  }

  const weakFragments = [
    'hola bastian',
    'servicio',
    'nombre',
    'correo',
    'whatsapp',
    'urgencia',
    'datos del caso',
    'descripcion del problema',
    'descripcion',
    'proyecto',
    'portafolio'
  ];

  const hits = weakFragments.filter(fragment => normalized.includes(fragment));

  return hits.length >= 4;
}

private isMeaningfulText(
  value: string,
  options: {
    minLength: number;
    maxLength: number;
    minLetters: number;
    minWords: number;
  }
): boolean {
  const clean = this.cleanText(value);

  if (clean.length < options.minLength) return false;
  if (clean.length > options.maxLength) return false;
  if (!this.hasMinimumLetters(clean, options.minLetters)) return false;
  if (!this.hasEnoughWords(clean, options.minWords)) return false;

  if (this.containsGeneratedRequestTemplate(clean)) return false;
  if (this.hasTooManySymbols(clean)) return false;
  if (this.hasSuspiciousRepetition(clean)) return false;
  if (this.hasLongNonsenseToken(clean)) return false;
  if (this.hasRepeatedChunk(clean)) return false;
  if (this.hasBadLetterSymbolBalance(clean)) return false;
  if (this.hasExcessivePunctuationRun(clean)) return false;
  if (this.hasRepeatedSignificantPhrase(clean)) return false;

  return true;
}
}
