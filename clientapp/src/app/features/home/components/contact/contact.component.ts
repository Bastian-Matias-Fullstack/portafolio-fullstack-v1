import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, NgOptimizedImage],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  name: string = '';
  email: string = '';
  message: string = '';

  sendForm() {
    console.log('Formulario enviado (modo demo)');
    console.log({ name: this.name, email: this.email, message: this.message });

    alert("Gracias por tu mensaje. Muy pronto me pondré en contacto contigo.");
  }

}
