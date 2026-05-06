import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CasoDetalle {
  id: string;
  cliente: string;
  tipo: string;
  estado: 'Pendiente' | 'En revisión' | 'Cerrado';
  responsable: string;
    comentario?: string; // 👈 ESTA LÍNEA
}

@Component({
  selector: 'app-caso-detalle-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './caso-detalle-modal.component.html',
  styleUrls: ['./caso-detalle-modal.component.css']
})
export class CasoDetalleModalComponent {

  @Input() caso!: CasoDetalle;
  @Output() close = new EventEmitter<void>();

  cerrar(): void {
    this.close.emit();
  }
}
