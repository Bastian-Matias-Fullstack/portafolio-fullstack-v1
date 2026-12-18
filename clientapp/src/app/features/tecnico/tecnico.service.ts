import { Injectable } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TecnicoModule } from './models/tecnico-module.model';
import { TECNICO_CONFIG } from './config/tecnico.config';

@Injectable({
  providedIn: 'root'
})
export class TecnicoService {

  constructor(private sanitizer: DomSanitizer) {}
private safe(url: string): SafeResourceUrl{
  return this.sanitizer.bypassSecurityTrustResourceUrl(url);
}
  // ============================================================
  // OBTENER LISTA DE MÓDULOS TÉCNICOS (3 módulos)
  // Importante: Si mañana agregas otro demo, lo pones aquí.
  // ============================================================
  getModulosTecnicos(): TecnicoModule[] {
    return [
      {
        id: 'casos',
        nombre: 'Gestión de Casos Jurídicos',
        descripcion: 'Módulo avanzado para el manejo integral de casos jurídicos, con arquitectura limpia, validaciones robustas y flujos profesionales.',
        tecnologias: [
          '.NET 8', 'Clean Architecture', 'EF Core 8', 'JWT Auth + Policies',
          'FluentValidation', 'SQL Server', 'JavaScript', 'Bootstrap'
        ],
        flujos: [
          'CRUD avanzado de casos',
          'Paginación y filtros combinados',
          'Creación automática de cliente',
          'Roles y permisos basados en JWT',
          'Cierre técnico con reglas de negocio'
        ],
        demoDirectUrl: TECNICO_CONFIG.demoUrls.casos,
  demoUrl: this.safe(TECNICO_CONFIG.demoUrls.casos),
        //swaggerUrl: TECNICO_CONFIG.swaggerUrls.casos,
        repoUrl: TECNICO_CONFIG.repos.casos,
        credenciales: {
          usuario: 'abogado@legal.cl',
          password: 'Abogado.Legal.123'
        }
      },

{
  id: 'roles',
  nombre: 'Gestión de Roles',
  descripcion: 'Módulo para administrar roles y permisos con control de acceso estricto, asociación rol-usuario y validación en backend.',
  tecnologias: [
    '.NET 8',
    'EF Core 8',
    'Roles / Claims',
    'JWT + Policies',
    'Lógica desacoplada',
    'SQL Server'
  ],
  flujos: [
    'CRUD de roles',
    'Asignación de permisos',
    'Asociación de roles a usuarios',
    'Validación de acceso'
  ],
  demoDirectUrl: TECNICO_CONFIG.demoUrls.roles,
  demoUrl: this.safe(TECNICO_CONFIG.demoUrls.roles),
  //swaggerUrl: TECNICO_CONFIG.swaggerUrls.roles,
  repoUrl: TECNICO_CONFIG.repos.roles,
  credenciales: {
    usuario: 'admin@legal.cl',
    password: 'Admin.Legal.123'
  }
},
{
  id: 'usuarios',
  nombre: 'Administración de Usuarios',
  descripcion: 'Sistema para gestionar usuarios, activación, edición y seguridad aplicada, con autenticación y control de acceso por roles.',
  tecnologias: [
    '.NET 8',
    'EF Core 8',
    'JWT + Policies',
    'SQL Server',
    'Hashing seguro',
    'Servicios limpios'
  ],
  flujos: [
    'Crear usuario',
    'Editar / Activar / Desactivar',
    'Asignar roles',
    'Cambiar contraseña con validación avanzada'
  ],
  demoDirectUrl: TECNICO_CONFIG.demoUrls.usuarios,
  demoUrl: this.safe(TECNICO_CONFIG.demoUrls.usuarios),
 //swaggerUrl: TECNICO_CONFIG.swaggerUrls.usuarios,
  repoUrl: TECNICO_CONFIG.repos.usuarios,
  credenciales: {
    usuario: 'Soporte@legal.cl',
    password: 'Soporte.Legal.123'
  }
}
    ];
  }
}
