import { SafeResourceUrl } from '@angular/platform-browser';
export interface TecnicoModule {
  id: string; // Identificador único del módulo
  nombre: string; // Nombre visible en la tarjeta
  descripcion: string; // Descripción del módulo
  tecnologias: string[]; // Tecnologías usadas (.NET, Angular, JWT...)
  flujos: string[]; // Flujos funcionales implementados
  demoDirectUrl: string; // URL HTTPS del mismo módulo, para abrir fuera del iframe
  demoUrl: SafeResourceUrl; // URL al demo funcional (iframe)
  //swaggerUrl: string; // URL a la API Swagger
  repoUrl: string; // Enlace al repositorio GitHub

  credenciales?: {
    usuario: string;
    password: string;
  }; // (Opcional) Usuario para probar el demo
}
