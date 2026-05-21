import { AnalyticsService } from '../../../core/services/analytics.service';
import { Router } from '@angular/router';
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonthlyReportPdfService } from '../../../shared/services/monthly-report-pdf.service';
import { CasoDetalleModalComponent, CasoDetalle } from './casos/caso-detalle-modal.component';
import { FormsModule } from '@angular/forms';
import { ActionModalComponent, ActionModalConfig } from '../../../shared/components/action-modal/action-modal.component';
import { CasePdfService } from '../../../shared/services/case-pdf.service';
import { LegalappWarmupService } from '../../../core/services/legalapp-warmup.service';


type DemoView =
  | 'resumen'
  | 'login'
  | 'dashboard'
  | 'casos'
  | 'roles'
  | 'reportes';

@Component({
  selector: 'app-demo-modal',
  standalone: true,
  imports: [CommonModule, CasoDetalleModalComponent, FormsModule, ActionModalComponent],
  templateUrl: './demo-modal.component.html',
  styleUrls: ['./demo-modal.component.css'],
})
export class DemoModalComponent {

  @Output() close = new EventEmitter<void>();

  activeDemoView: DemoView = 'resumen';

  isLoading = false;
  loginSuccess = false;
  comentario?: string;
  isOpeningTechnicalDemo = false;
  casePdfFallbackMessage = '';
    // =========================
  // Detalle de Caso (estado)
  // =========================
  showCasoDetalle = false;

  casoSeleccionado: CasoDetalle = {
    id: '#1243',
    cliente: 'Cliente A',
    tipo: 'Solicitud de revisión',
    estado: 'Pendiente',
    responsable: 'Operador Juan',

  };
  casosMock: CasoDetalle[] = [
  {
    id: '#1245',
    cliente: 'Cliente A',
    tipo: 'Solicitud de revisión',
    estado: 'Pendiente',
    responsable: 'Operador Juan'
  },
  {
    id: '#1244',
    cliente: 'Cliente B',
    tipo: 'Caso jurídico interno',
    estado: 'Cerrado',
    responsable: 'Abogado María'
  },
  {
    id: '#1243',
    cliente: 'Cliente C',
    tipo: 'Solicitud operativa',
    estado: 'En revisión',
    responsable: 'Operador Carlos'
  }
];


constructor(
  private monthlyReportPdfService: MonthlyReportPdfService,
  private casePdfService: CasePdfService,
  private legalappWarmupService: LegalappWarmupService,
  private router: Router,
  private analytics: AnalyticsService
) {}

  closeDemo(): void {
    this.close.emit();
  }

setDemoView(view: DemoView): void {
  this.analytics.track('empresas_demo_tab_click', {
    module: 'empresas',
    tab: view
  });

  this.activeDemoView = view;
  if (view !== 'casos') {
  this.casePdfFallbackMessage = '';
}
}

  simulateLogin(): void {
    if (this.isLoading) return;

    this.isLoading = true;

    setTimeout(() => {
      this.isLoading = false;
      this.loginSuccess = true;

      setTimeout(() => {
        this.loginSuccess = false;
      }, 1800);
    }, 1500);
  }

exportMonthlyReport(): void {
  this.analytics.track('empresas_monthly_pdf_export', {
    module: 'empresas',
    source: 'demo_modal'
  });

  this.monthlyReportPdfService.generateMonthlyReport();
}
  precalentarLegalApp(): void {
  this.legalappWarmupService.precalentar();
}
async openTechnicalProfileReference(): Promise<void> {
  if (this.isOpeningTechnicalDemo) return;

  this.isOpeningTechnicalDemo = true;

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
  cerrarDetalleCaso(): void {
  this.showCasoDetalle = false;
}

showActionModal = false;
actionModalConfig!: ActionModalConfig;
onActionConfirm!: (value: string | null) => void;


searchTerm: string = '';

get casosFiltrados(): CasoDetalle[] {
  if (!this.searchTerm.trim()) {
    return this.casosMock;
  }

  const term = this.searchTerm.toLowerCase();

  return this.casosMock.filter(c =>
    c.id.toLowerCase().includes(term) ||
    c.cliente.toLowerCase().includes(term)
  );
}

private nextId = 1246; // ajusta al último ID visible
agregarCaso(): void {
  this.actionModalConfig = {
    title: 'Nuevo caso',
    placeholder: 'Nombre del cliente',
    requireInput: true,
    confirmText: 'Crear'
  };

  this.onActionConfirm = (cliente) => {
    if (!cliente) return;

    const nuevoCaso: CasoDetalle = {
      id: `#${this.nextId++}`,
      cliente,
      tipo: 'Solicitud interna',
      estado: 'Pendiente',
      responsable: 'Sin asignar'
    };

    this.casosMock.unshift(nuevoCaso);
    this.showActionModal = false;
  };

  this.showActionModal = true;
}



    // =========================
  // Detalle de Caso (acciones)
  // =========================
// VER
abrirDetalleCaso(caso: CasoDetalle): void {
  this.casoSeleccionado = caso;
  this.showCasoDetalle = true;
}

iniciarRevision(caso: CasoDetalle): void {
  if (caso.estado !== 'Pendiente') {
    alert('Este caso ya fue procesado.');
    return;
  }

  caso.estado = 'En revisión';
  caso.responsable = 'Operador asignado';
}

//cerrar caso
cerrarCaso(caso: CasoDetalle): void {
  if (caso.estado === 'Pendiente') return;

  this.actionModalConfig = {
    title: 'Cerrar caso',
    message: `¿Confirmas el cierre del caso ${caso.id}?`,
    confirmText: 'Cerrar'
  };

  this.onActionConfirm = () => {
    caso.estado = 'Cerrado';
    this.showActionModal = false;
  };

  this.showActionModal = true;
}



//eliminar caso
eliminarCaso(caso: CasoDetalle): void {
  if (caso.estado !== 'Cerrado') return;

  this.actionModalConfig = {
    title: 'Eliminar caso',
    message: `¿Eliminar definitivamente el caso ${caso.id}?`,
    confirmText: 'Eliminar',
    cancelText: 'Cancelar'
  };

  this.onActionConfirm = () => {
    this.casosMock = this.casosMock.filter(c => c !== caso);
    this.showActionModal = false;
  };

  this.showActionModal = true;
}




// RECHAZAR
rechazarCaso(caso: CasoDetalle): void {
  caso.estado = 'Cerrado';
}

comentarCaso(caso: CasoDetalle): void {
  this.actionModalConfig = {
    title: `Comentario · Caso ${caso.id}`,
    placeholder: 'Escribe el comentario',
    requireInput: true,
    confirmText: 'Guardar'
  };

  this.onActionConfirm = (comentario) => {
    if (!comentario) return;

    caso.comentario = comentario;
    this.showActionModal = false;
  };

  this.showActionModal = true;
}




exportarCasoPDF(caso: CasoDetalle): void {
  this.casePdfFallbackMessage = '';

  this.analytics.track('empresas_case_pdf_export', {
    module: 'empresas',
    source: 'demo_modal',
    status: caso.estado
  });

  const opened = this.casePdfService.openCasoPdf(caso);

  if (!opened) {
    this.casePdfFallbackMessage =
      'No pudimos confirmar la apertura del informe. Tu navegador o una extensión puede haber bloqueado la ventana. Si se descargó un archivo, ábrelo manualmente.';
  }
}


}
