import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SafeUrlPipe } from '../../pipes/safe-url.pipe';

@Component({
  selector: 'app-cta-agendar',
  standalone: true,
  imports: [CommonModule, SafeUrlPipe],
  templateUrl: './cta-agendar.component.html',
  styleUrls: ['./cta-agendar.component.css']
})
export class CtaAgendarComponent {
  @Output() cerrar = new EventEmitter<void>();

  readonly calendlyUrl: string = 'https://calendly.com/bastian-dev-fullstack-mzjy/30min';
  closing = false;

  cerrarModal(): void {
    if (this.closing) return;

    this.closing = true;

    setTimeout(() => {
      this.cerrar.emit();
    }, 240);
  }
}