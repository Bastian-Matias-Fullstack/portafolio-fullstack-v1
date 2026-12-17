import { Routes } from '@angular/router';

export const routes: Routes = [

  // Selector de entrada
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/selector/selector.component')
        .then(m => m.HomeSelectorComponent),
    data: { animation: 'SelectorPage' }
  },

  // Empresas
  {
    path: 'empresas',
    loadComponent: () =>
      import('./features/empresas/empresas.component')
        .then(m => m.EmpresasComponent),
    data: { animation: 'EmpresasPage' }
  },

  // Servicios
  {
    path: 'servicios',
    loadComponent: () =>
      import('./features/servicios/servicios.component')
        .then(m => m.ServiciosExpressComponent),
    data: { animation: 'ServiciosPage' }
  },

  // Técnico
  {
    path: 'tecnico',
    loadComponent: () =>
      import('./features/tecnico/tecnico.component')
        .then(m => m.TecnicoComponent),
    data: { animation: 'TecnicoPage' }
  },

// Evita exponer componentes legacy con placeholders o datos no finales.
{
  path: 'home',
  redirectTo: '',
  pathMatch: 'full'
},

  // 👉 Ruta EXPLORAR — antes del wildcard
  {
    path: 'explorar',
    loadComponent: () =>
      import('./features/explorar-todo/explorar-todo.component')
        .then(m => m.ExplorarTodoComponent),
    data: { animation: 'ExplorarPage' }
  },

  // Wildcard — ÚNICO y SIEMPRE al final
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
