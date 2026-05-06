import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ActionModalConfig {
  title: string;
  message?: string;
  placeholder?: string;
  confirmText?: string;
  cancelText?: string;
  requireInput?: boolean;
    multiline?: boolean; 
}

@Component({
  selector: 'app-action-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './action-modal.component.html',
  styleUrls: ['./action-modal.component.css']
})
export class ActionModalComponent {

  @Input() config!: ActionModalConfig;

  @Output() confirm = new EventEmitter<string | null>();
  @Output() cancel = new EventEmitter<void>();

  inputValue: string = '';

  onConfirm(): void {
    if (this.config.requireInput && !this.inputValue.trim()) {
      return;
    }

    this.confirm.emit(this.inputValue || null);
    this.reset();
  }

  onCancel(): void {
    this.cancel.emit();
    this.reset();
  }

  private reset(): void {
    this.inputValue = '';
  }
  
}
