import { ModalContactoEmpresasComponent } from './contacto/modal-contacto-empresas.component';
import { AnalyticsService } from '../../core/services/analytics.service';
import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalDetalleTecnicoComponent } from './tecnico/modal-detalle-tecnico.component';
import { DemoModalComponent } from './demo/demo-modal.component';
import { ScrollLockService } from '../../core/services/scroll-lock.service';

@Component({
  selector: 'app-empresas',
  standalone: true,
  imports: [CommonModule,ModalDetalleTecnicoComponent,DemoModalComponent,ModalContactoEmpresasComponent],
  templateUrl: './empresas.component.html',
  styleUrls: ['./empresas.component.css']
})
export class EmpresasComponent implements OnInit, AfterViewInit, OnDestroy {// ===== Modal Demo Empresarial =====
  isDemoOpen = false;

  // ===== Modal Contacto Empresas =====
  isContactModalOpen = false;
  contactModalSource = 'floating_whatsapp';

constructor(
  private scrollLock: ScrollLockService,
  private router: Router,
  private route: ActivatedRoute,
  private analytics: AnalyticsService
) {}
private forceScrollTop(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

ngOnInit(): void {
  if (!this.route.snapshot.fragment) {
    this.forceScrollTop();
  }

  this.analytics.track('empresas_page_view', {
    module: 'empresas',
    page: 'empresas'
  });
}

ngAfterViewInit(): void {
  if (this.route.snapshot.fragment) return;

  requestAnimationFrame(() => {
    setTimeout(() => {
      this.forceScrollTop();
    }, 200);
  });
}

openDemo(): void {
  this.analytics.track('empresas_demo_open', {
    module: 'empresas',
    source: 'empresas_page'
  });

  this.isDemoOpen = true;
  this.scrollLock.lock();
}

closeDemo(): void {
  this.analytics.track('empresas_demo_close', {
    module: 'empresas'
  });

  this.isDemoOpen = false;
  this.scrollLock.unlock();
}


  scrollTo(anchorId: string): void {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  goHome(): void {
  this.router.navigate(['/']);
}

  openCalendly(): void {
window.open(
  'https://calendly.com/bastian-dev-fullstack-mzjy/30min',
  '_blank',
  'noopener,noreferrer'
);}

openWhatsApp(): void {
  this.openContactModal('floating_whatsapp');
}

openContactModal(source: string = 'empresas_page'): void {
  this.analytics.track('empresas_contact_modal_open', {
    module: 'empresas',
    source
  });

  (document.activeElement as HTMLElement | null)?.blur();

  this.contactModalSource = source;
  this.isContactModalOpen = true;
  this.scrollLock.lock();
}

closeContactModal(): void {
  this.analytics.track('empresas_contact_modal_close', {
    module: 'empresas',
    source: this.contactModalSource
  });

  this.isContactModalOpen = false;
  this.scrollLock.unlock();
}

trackLinkedIn(): void {
  this.analytics.track('empresas_linkedin_click', {
    module: 'empresas',
    source: 'empresas_page'
  });
}
showTechnicalDetail = false;

openTechnicalDetail(): void {
  this.analytics.track('empresas_technical_detail_open', {
    module: 'empresas',
    source: 'empresas_page'
  });

  this.showTechnicalDetail = true;
  this.scrollLock.lock();
}
openContactFromTechnicalDetail(): void {
  this.showTechnicalDetail = false;
  this.scrollLock.unlock();

  setTimeout(() => {
    this.openContactModal('technical_detail_modal');
  }, 0);
}

closeTechnicalDetail() {
  this.showTechnicalDetail = false;
    this.scrollLock.unlock();
}
isCalendlyOpen: boolean = false;

openCalendlyModal(): void {
  this.analytics.track('empresas_calendly_open', {
    module: 'empresas',
    source: 'empresas_page'
  });

  this.scrollLock.lock();
  this.isCalendlyOpen = true;
}

closeCalendlyModal(): void {
  this.analytics.track('empresas_calendly_close', {
    module: 'empresas'
  });

  this.isCalendlyOpen = false;
  this.scrollLock.unlock();
}

ngOnDestroy(): void {
  this.isDemoOpen = false;
  this.showTechnicalDetail = false;
  this.isCalendlyOpen = false;
  this.isContactModalOpen = false;
  this.scrollLock.clear();
}
}
