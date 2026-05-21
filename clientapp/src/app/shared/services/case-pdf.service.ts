import { Injectable } from '@angular/core';
import { CasoDetalle } from '../../features/empresas/demo/casos/caso-detalle-modal.component';

@Injectable({ providedIn: 'root' })
export class CasePdfService {

openCasoPdf(caso: CasoDetalle): boolean {
  const html = this.buildHtml(caso);
  const fileName = this.buildFileName(caso);

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const win = window.open(url, '_blank');

  if (win) {
    win.opener = null;

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 60000);

    return true;
  }

  this.downloadHtmlFallback(url, fileName);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 60000);

  return false;
}

private downloadHtmlFallback(url: string, fileName: string): void {
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

private buildFileName(caso: CasoDetalle): string {
  const safeId = caso.id.replace(/[^a-zA-Z0-9_-]/g, '');

  return `informe-caso-${safeId || 'demo'}.html`;
}

  private buildHtml(caso: CasoDetalle): string {
    const fecha = new Date().toLocaleDateString();

    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Informe ${caso.id}</title>

<style>
  /* ===== RESET DOCUMENTO ===== */
  body {
    font-family: "Segoe UI", Roboto, Arial, sans-serif;
    background: #e5e7eb;
    margin: 0;
    padding: 60px 0;
    color: #111827;
  }

  /* ===== CONTENEDOR DOCUMENTO ===== */
  .document {
    width: 820px;
    margin: 0 auto;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 20px 50px rgba(0,0,0,0.12);
    overflow: hidden;
  }

  /* ===== HEADER CORPORATIVO ===== */
  .doc-header {
    background: linear-gradient(135deg, #1e3a8a, #2563eb);
    color: white;
    padding: 28px 36px;
  }

  .doc-header h1 {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .doc-header .meta {
    margin-top: 6px;
    font-size: 13px;
    opacity: 0.9;
  }

  /* ===== CUERPO ===== */
  .doc-body {
    padding: 36px;
  }

  /* ===== TITULOS SECCION ===== */
  h2 {
    font-size: 15px;
    margin: 36px 0 14px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #1f2937;
    position: relative;
  }

  h2::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -6px;
    width: 42px;
    height: 3px;
    background: #2563eb;
    border-radius: 999px;
  }

  /* ===== TARJETAS ===== */
  .card {
    background: #f9fafb;
    border-radius: 12px;
    padding: 18px 22px;
    border: 1px solid #e5e7eb;
    margin-top: 16px;
  }

  /* ===== GRID INFO ===== */
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px 24px;
    font-size: 14px;
  }

  .label {
    font-weight: 600;
    color: #374151;
  }

  /* ===== TEXTO ===== */
  p {
    margin: 0;
    font-size: 14px;
    line-height: 1.6;
  }

  /* ===== LISTAS ===== */
  ul {
    margin: 0;
    padding-left: 18px;
    font-size: 14px;
  }

  ul li {
    margin-bottom: 8px;
  }

  /* ===== FOOTER ===== */
  footer {
    margin-top: 52px;
    padding: 18px 36px;
    background: #f3f4f6;
    font-size: 11px;
    color: #6b7280;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .footer-left {
    font-weight: 600;
    color: #374151;
  }

  .footer-right {
    text-align: right;
  }
</style>

</head>

<body>

  <div class="document">

    <!-- HEADER -->
    <div class="doc-header">
      <h1>Sistema Interno Empresarial</h1>
      <div class="meta">
        Informe de Caso ${caso.id} · Generado el ${fecha}
      </div>
    </div>

    <!-- CUERPO -->
    <div class="doc-body">

      <!-- FICHA DEL CASO -->
      <h2>Ficha del Caso</h2>
      <div class="card grid">
        <div><span class="label">Cliente:</span> ${caso.cliente}</div>
        <div><span class="label">Tipo:</span> ${caso.tipo}</div>
        <div><span class="label">Estado:</span> ${caso.estado}</div>
        <div><span class="label">Responsable:</span> ${caso.responsable}</div>
      </div>

      <!-- RESUMEN -->
      <h2>Resumen Ejecutivo</h2>
      <div class="card">
        <p>
          ${caso.comentario ?? 'Caso gestionado dentro del flujo estándar del sistema interno empresarial.'}
        </p>
      </div>

      <!-- TRAZABILIDAD -->
      <h2>Trazabilidad del Caso</h2>
      <div class="card">
        <ul>
          <li>Caso registrado en el sistema</li>
          <li>Revisión iniciada por el área correspondiente</li>
          ${caso.comentario ? '<li>Comentario agregado por el responsable</li>' : ''}
          <li>Caso cerrado y validado</li>
          <li>Documento generado automáticamente</li>
        </ul>
      </div>

    </div>

    <!-- FOOTER -->
    <footer>
      <div class="footer-left">
        Documento generado automáticamente
      </div>
      <div class="footer-right">
        Demo profesional · .NET + Angular
      </div>
    </footer>

  </div>

</body>

</html>
`;
  }
}
