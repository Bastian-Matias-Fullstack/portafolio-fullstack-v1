# Portafolio Fullstack .NET + Angular

### Bastián Espinoza · Desarrollador Fullstack .NET Semi Senior

Portafolio profesional orientado a **reclutadores, líderes técnicos, empresas y clientes**, con módulos comerciales, servicios Express y acceso a evidencia técnica desplegada.

[![Demo](https://img.shields.io/badge/Demo-Ver%20portafolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://bastian-fullstack.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-bastian--espinoza--dotnet-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/bastian-espinoza-dotnet)
[![GitHub](https://img.shields.io/badge/GitHub-Bastian--Matias--Fullstack-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Bastian-Matias-Fullstack)

</div>

![Vista previa del portafolio](clientapp/public/assets/og/portfolio-preview.png)

---

## Descripción

Este repositorio contiene el código fuente de mi portafolio profesional. La aplicación organiza mi propuesta en distintos recorridos según el tipo de visitante:

- **Empresas:** soluciones web empresariales, sistemas internos y proyectos de mayor alcance.
- **Servicios Express:** correcciones, APIs, integraciones, dashboards y entregas acotadas.
- **Perfil técnico:** stack, módulos demostrativos y acceso a la demo ControlLex / LegalApp.
- **Explorar todo:** vista consolidada del portafolio, servicios y evidencia técnica.

La aplicación frontend está implementada con **Angular 20**, publicada en **Vercel** y preparada como SPA con rutas independientes, componentes standalone y carga diferida.

El repositorio también incluye una **base arquitectónica .NET 8** organizada por capas para la evolución futura del portafolio hacia funcionalidades backend propias.

---

## Estado actual

| Componente | Estado | Descripción |
|---|---|---|
| Frontend Angular | Producción | Aplicación principal desplegada en Vercel |
| Módulo Empresas | Implementado | Presentación de soluciones empresariales y contacto |
| Servicios Express | Implementado | Servicios acotados, precios de referencia y formularios |
| Perfil técnico | Implementado | Stack, módulos, credenciales demo y acceso a ControlLex |
| Integración ControlLex | Implementada | Warm-up y enlaces hacia la demo desplegada |
| Exportación PDF | Implementada | Generación de documentos desde el frontend |
| Analítica | Implementada | Eventos propios y Google Tag Manager |
| Backend .NET 8 | Base inicial | Estructura por capas preparada para evolución |
| Pruebas automatizadas | Inicial | Proyectos y archivos base aún en expansión |
| CI/CD del repositorio | Pendiente | Próxima mejora planificada |

---

## Funcionalidades principales

- Selector de entrada según el objetivo del visitante.
- Rutas independientes con **lazy loading**.
- Presentación de experiencia, stack y proyectos.
- Módulo comercial para empresas y proyectos B2B.
- Catálogo de servicios Express.
- Formularios guiados para levantamiento inicial de requerimientos.
- Integración con Calendly, WhatsApp, correo y LinkedIn.
- Acceso a demo técnica desplegada.
- Servicio de warm-up para reducir la espera inicial de la demo.
- Generación de reportes y documentos PDF con `jsPDF`.
- Animaciones y transiciones con Angular Animations y GSAP.
- Metadatos SEO, Open Graph y Twitter Cards.
- Encabezados de seguridad configurados en Vercel.
- Google Tag Manager y eventos de analítica propios.

---

## Rutas públicas

| Ruta | Módulo |
|---|---|
| `/` | Selector principal |
| `/empresas` | Soluciones para empresas |
| `/servicios` | Servicios Express |
| `/tecnico` | Perfil y evidencia técnica |
| `/explorar` | Recorrido consolidado |

Las rutas no reconocidas redirigen al selector principal.

---

## Stack técnico

### Frontend

- Angular 20.3
- TypeScript 5.9
- RxJS 7.8
- Angular Router
- Angular Animations
- Standalone Components
- HTML5 y CSS3
- GSAP
- jsPDF y jsPDF-AutoTable

### Base backend

- .NET 8
- ASP.NET Core Web API
- Arquitectura por capas:
  - Domain
  - Application
  - Infrastructure
  - API
- xUnit y Coverlet como base de testing

### Despliegue y herramientas

- Vercel
- Git y GitHub
- Google Tag Manager
- Visual Studio / Visual Studio Code
- npm y Angular CLI

---

## Arquitectura del repositorio

```text
portafolio-fullstack-v1/
├── Portfolio.API/             # API ASP.NET Core 8 — base inicial
├── Portfolio.Application/     # Capa de aplicación
├── Portfolio.Domain/          # Dominio
├── Portfolio.Infrastructure/  # Infraestructura
├── Portfolio.Tests/           # Base de pruebas xUnit
└── clientapp/                 # Aplicación Angular desplegada
    ├── public/
    └── src/
        └── app/
            ├── core/          # Servicios transversales
            ├── features/      # Módulos funcionales
            └── shared/        # Componentes y servicios reutilizables
```

### Organización del frontend

```text
clientapp/src/app/
├── core/
│   └── services/
├── features/
│   ├── selector/
│   ├── empresas/
│   ├── servicios/
│   ├── tecnico/
│   └── explorar-todo/
└── shared/
    ├── components/
    ├── pipes/
    └── services/
```

---

## Ejecución local

### Requisitos

- Node.js compatible con Angular 20  
  El `package-lock.json` actual requiere Node `^20.19.0`, `^22.12.0` o `>=24.0.0`.
- npm 8 o superior.
- .NET SDK 8, solo para trabajar con la base backend.

### Frontend Angular

```bash
git clone https://github.com/Bastian-Matias-Fullstack/portafolio-fullstack-v1.git
cd portafolio-fullstack-v1/clientapp
npm ci
npm start
```

Abrir:

```text
http://localhost:4200
```

### Build de producción

```bash
cd clientapp
npm run build
```

### Pruebas frontend

```bash
cd clientapp
npm test
```

### Base backend .NET 8

```bash
dotnet restore Portfolio.API/Portfolio.API.csproj
dotnet build Portfolio.API/Portfolio.API.csproj
dotnet run --project Portfolio.API/Portfolio.API.csproj
```

La API actual funciona como base arquitectónica y todavía no representa el núcleo funcional del portafolio publicado.

---

## Despliegue

La aplicación se publica en Vercel:

**Producción:** [https://bastian-fullstack.vercel.app](https://bastian-fullstack.vercel.app)

`clientapp/vercel.json` configura:

- Reescritura para navegación SPA.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy` restrictiva.
- `X-Frame-Options: DENY`.

---

## Integración con la demo técnica

El portafolio enlaza con la demo ControlLex / LegalApp desplegada en Render. Incluye:

- Gestión de casos.
- Usuarios.
- Roles y permisos.
- Autenticación y autorización.
- Flujos demostrativos.
- Credenciales exclusivas del entorno demo.

Las credenciales visibles en el frontend corresponden únicamente a cuentas de demostración con acceso controlado. No deben reutilizarse en otros entornos.

---

## Calidad y seguridad

El repositorio aplica o contempla:

- Separación de responsabilidades.
- Componentes standalone.
- Lazy loading por ruta.
- Servicios reutilizables.
- Validaciones de formularios.
- Bloqueo de scroll centralizado para modales.
- Encabezados de seguridad en Vercel.
- Protección de archivos sensibles mediante `.gitignore`.
- Navegación externa con `noopener` y `noreferrer` donde corresponde.
- Entorno demo separado de sistemas reales.

### Antes de publicar cambios

```bash
cd clientapp
npm ci
npm run build
npm test
```

También se recomienda revisar:

- Enlaces externos.
- Datos de contacto.
- Metadatos Open Graph.
- Ausencia de secretos reales.
- Credenciales limitadas exclusivamente al entorno demo.

---

## Roadmap

- [ ] Añadir workflow de GitHub Actions para build y pruebas.
- [ ] Sustituir pruebas iniciales por casos de prueba reales.
- [ ] Evolucionar la API .NET 8 con funcionalidades propias del portafolio.
- [ ] Documentar eventos de analítica.
- [ ] Añadir capturas por módulo al README.
- [ ] Incorporar auditoría Lighthouse y accesibilidad.
- [ ] Centralizar enlaces profesionales en configuración.
- [ ] Eliminar o actualizar componentes legacy no utilizados.
- [ ] Publicar una release estable del portafolio.

---

## Autor

**Bastián Espinoza**  
Desarrollador Fullstack .NET Semi Senior

- Portafolio: [bastian-fullstack.vercel.app](https://bastian-fullstack.vercel.app/)
- LinkedIn: [linkedin.com/in/bastian-espinoza-dotnet](https://www.linkedin.com/in/bastian-espinoza-dotnet)
- GitHub: [github.com/Bastian-Matias-Fullstack](https://github.com/Bastian-Matias-Fullstack)
- Email: [bastian.dev.fullstack@gmail.com](mailto:bastian.dev.fullstack@gmail.com)

---

## Uso del código

Este repositorio se publica como evidencia técnica y portafolio profesional. Actualmente no incluye una licencia de uso abierta. La publicación del código no implica autorización automática para su redistribución o explotación comercial.
