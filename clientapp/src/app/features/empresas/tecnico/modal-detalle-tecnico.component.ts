import { AnalyticsService } from '../../../core/services/analytics.service';
import { Router } from '@angular/router';
import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LegalappWarmupService } from '../../../core/services/legalapp-warmup.service';

@Component({
  selector: 'app-modal-detalle-tecnico',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-detalle-tecnico.component.html',
  styleUrls: ['./modal-detalle-tecnico.component.css']
})
export class ModalDetalleTecnicoComponent {

  @Output() closeModal = new EventEmitter<void>();

  isClosing = false; // ← controla la animación de cierre

  tabs = [
    { id: 'arquitectura', label: 'Arquitectura' },
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'seguridad', label: 'Seguridad' },
    { id: 'datos', label: 'Datos' },
    { id: 'integraciones', label: 'Integraciones' },
  ];

  activeTab = 'arquitectura';
  isOpeningTechnicalDemo = false;
constructor(
  private legalappWarmupService: LegalappWarmupService,
  private router: Router,
  private analytics: AnalyticsService
) {}
  // ================
  // Cerrar con animación
  // ================
  close() {
    this.isClosing = true;                     // 1. activa animación de cierre

    setTimeout(() => {                          // 2. espera animación
      this.closeModal.emit();                   // 3. emite evento
      this.isClosing = false;                   // 4. reseteo por seguridad
    }, 300); // duración igual a modalFadeOut
  }
setActiveTab(tabId: string): void {
  this.analytics.track('empresas_technical_detail_tab_click', {
    module: 'empresas',
    source: 'technical_detail_modal',
    tab: tabId
  });

  this.activeTab = tabId;
}
openWhatsApp(): void {
  this.analytics.track('empresas_whatsapp_click', {
    module: 'empresas',
    source: 'technical_detail_modal'
  });

const message = encodeURIComponent(
`Hola Bastián,
Vengo desde la ficha técnica del módulo Empresas.

Me interesa conversar sobre una solución interna similar para mi empresa/equipo.

Quiero revisar alcance técnico, etapas y una posible primera versión funcional.`
);

  window.open(
    `https://wa.me/56940095052?text=${message}`,
    '_blank',
    'noopener,noreferrer'
  );
}
  precalentarLegalApp(): void {
  this.legalappWarmupService.precalentar();
}

async openTechnicalProfileReference(): Promise<void> {
  if (this.isOpeningTechnicalDemo) return;

  this.isOpeningTechnicalDemo = true;
  this.analytics.track('empresas_to_tecnico_click', {
  module: 'empresas',
  source: 'technical_detail_modal',
  focus: 'casos'
});

  await this.legalappWarmupService.warmupSilencioso().catch(() => {
    // silencioso a propósito
  });

  try {
    const navigated = await this.router.navigate(['/tecnico'], {
      queryParams: {
        from: 'empresas',
        focus: 'casos'
      },
      fragment: 'modulos-tecnicos'
    });

    if (!navigated) {
      this.isOpeningTechnicalDemo = false;
    }
  } catch {
    this.isOpeningTechnicalDemo = false;
  }
}
}
