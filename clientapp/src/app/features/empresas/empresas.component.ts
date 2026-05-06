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
  imports: [CommonModule,ModalDetalleTecnicoComponent,DemoModalComponent],
  templateUrl: './empresas.component.html',
  styleUrls: ['./empresas.component.css']
})
export class EmpresasComponent implements OnInit, AfterViewInit, OnDestroy {// ===== Modal Demo Empresarial =====
  isDemoOpen = false;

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
  this.analytics.track('empresas_whatsapp_click', {
    module: 'empresas',
    source: 'empresas_page'
  });

  const message = encodeURIComponent(
    "Hola Bastián 👋\nVengo desde tu portafolio y quiero hacerte una consulta rápida sobre los sistemas internos empresariales."
  );

  window.open(`https://wa.me/56933311504?text=${message}`, '_blank', 'noopener,noreferrer');
}

openLinkedIn(): void {
  this.analytics.track('empresas_linkedin_click', {
    module: 'empresas',
    source: 'empresas_page'
  });

  window.open(
    'https://www.linkedin.com/in/bastian-espinoza-ubilla-4663a6189/',
    '_blank',
    'noopener,noreferrer'
  );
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

closeTechnicalDetail() {
  this.showTechnicalDetail = false;
    this.scrollLock.unlock();
}
isCalendlyOpen: boolean = false;

openCalendlyModal(): void {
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
  this.scrollLock.clear();
}

}
