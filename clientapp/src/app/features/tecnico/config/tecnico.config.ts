// ============================================================
// CONFIGURACIÓN DEL MÓDULO TÉCNICO
// Aquí centralizamos TODAS las URLs y valores globales usados
// en los demos, swagger, repos y elementos compartidos.
// ============================================================

export const TECNICO_CONFIG = {

// -------------------------------
// 1. URLs DE LOS DEMOS
// -------------------------------
demoUrls: {
  casos: 'https://legalapp-demo.onrender.com/login.html?demo=casos',
  roles: 'https://legalapp-demo.onrender.com/login.html?demo=roles',
  usuarios: 'https://legalapp-demo.onrender.com/login.html?demo=usuarios'
},

  // -------------------------------
  // 3. REPOSITORIOS PÚBLICOS
  // -------------------------------
repos: {
  casos: 'https://github.com/Bastian-Matias-Fullstack/ControlLex-demo',
  roles: 'https://github.com/Bastian-Matias-Fullstack/ControlLex-demo',
  usuarios: 'https://github.com/Bastian-Matias-Fullstack/ControlLex-demo'
},

  portfolioRepo: 'https://github.com/Bastian-Matias-Fullstack/portafolio-fullstack-v1',

  // -------------------------------
  // 4. RUTA PARA EL CV DEL USUARIO
  // -------------------------------
  cvPath: 'assets/cv/cv_bastian_espinoza.pdf',

  // -------------------------------
  // 5. OPCIONES VISUALES / MODALES
  // -------------------------------
  modalOptions: {
    animationDuration: 350,      // milisegundos
    blurBackground: true,
    closeOnBackdropClick: true,
  }
};
