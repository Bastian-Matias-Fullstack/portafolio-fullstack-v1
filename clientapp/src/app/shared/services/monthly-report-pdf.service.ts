import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Injectable({
  providedIn: 'root'
})
export class MonthlyReportPdfService {

  private readonly COLORS = {
    navy: '#0B1020',
    navySoft: '#111A33',
    panel: '#F8FAFC',
    border: '#E2E8F0',
    text: '#0F172A',
    muted: '#64748B',
    white: '#FFFFFF',
    cyan: '#6CF4FF',
    violet: '#FF7BFF',
    blue: '#2563EB',
    green: '#22C55E',
    yellow: '#FACC15',
    red: '#EF4444',
    slate: '#334155'
  };

  generateMonthlyReport(): void {
    const doc = new jsPDF('p', 'pt', 'a4');

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const generatedAt = new Date().toLocaleString('es-CL', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    const reportFileName = 'Informe_Mensual_Gestion_Demo.pdf';

    this.drawCover(doc, pageWidth, pageHeight, generatedAt);

    doc.addPage();
    this.drawPageHeader(doc, pageWidth, 'Resumen ejecutivo');
    this.drawExecutiveSummary(doc, pageWidth);

    doc.addPage();
    this.drawPageHeader(doc, pageWidth, 'Distribucion y carga operativa');
    this.drawOperationalDistribution(doc, pageWidth);

    doc.addPage();
    this.drawPageHeader(doc, pageWidth, 'Riesgos, controles y auditoria');
    this.drawRisksAndAudit(doc, pageWidth);

    this.drawPageNumbers(doc, pageWidth, pageHeight);

    doc.save(reportFileName);
  }

  /* =========================================================
     PORTADA
  ========================================================= */
  private drawCover(doc: jsPDF, pageWidth: number, pageHeight: number, generatedAt: string): void {
    doc.setFillColor(this.COLORS.navy);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    doc.setFillColor(this.COLORS.navySoft);
    doc.roundedRect(42, 42, pageWidth - 84, pageHeight - 84, 24, 24, 'F');

    doc.setDrawColor(this.COLORS.cyan);
    doc.setLineWidth(1.2);
    doc.roundedRect(42, 42, pageWidth - 84, pageHeight - 84, 24, 24, 'S');

    doc.setFillColor(this.COLORS.cyan);
    doc.circle(72, 72, 5, 'F');

    doc.setFillColor(this.COLORS.violet);
    doc.circle(90, 72, 5, 'F');

    doc.setFillColor(this.COLORS.green);
    doc.circle(108, 72, 5, 'F');

    doc.setTextColor(this.COLORS.white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.text('Informe mensual', 64, 150);

    doc.setFontSize(28);
    doc.text('de gestion', 64, 184);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(13);
    doc.setTextColor('#CBD5E1');
    doc.text(
      'Sistema Interno Empresarial - Demo operativo',
      64,
      222
    );

    doc.setFillColor('#172554');
    doc.roundedRect(64, 265, pageWidth - 128, 118, 18, 18, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(this.COLORS.cyan);
    doc.text('Periodo', 88, 304);

    doc.setTextColor(this.COLORS.white);
    doc.setFontSize(16);
    doc.text('Demo operativo', 88, 330);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#CBD5E1');
    doc.text(`Generado: ${generatedAt}`, 88, 356);

    doc.setFillColor(this.COLORS.cyan);
    doc.roundedRect(64, 430, 128, 58, 14, 14, 'F');

    doc.setTextColor('#020617');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('22', 86, 462);

    doc.setFontSize(8.5);
    doc.text('Casos creados', 86, 478);

    doc.setFillColor(this.COLORS.violet);
    doc.roundedRect(214, 430, 128, 58, 14, 14, 'F');

    doc.setTextColor('#020617');
    doc.setFontSize(18);
    doc.text('74%', 236, 462);

    doc.setFontSize(8.5);
    doc.text('Tasa de cierre', 236, 478);

    doc.setFillColor(this.COLORS.green);
    doc.roundedRect(364, 430, 128, 58, 14, 14, 'F');

    doc.setTextColor('#020617');
    doc.setFontSize(18);
    doc.text('3.2 d', 386, 462);

    doc.setFontSize(8.5);
    doc.text('Tiempo promedio', 386, 478);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor('#94A3B8');
    doc.text(
      'Documento generado automaticamente desde el sistema interno empresarial.',
      64,
      pageHeight - 92
    );

    doc.setTextColor('#64748B');
    doc.text(
      'Uso demostrativo - datos simulados para referencia comercial y tecnica.',
      64,
      pageHeight - 72
    );
  }

  /* =========================================================
     HEADER / FOOTER
  ========================================================= */
  private drawPageHeader(doc: jsPDF, pageWidth: number, title: string): void {
    doc.setFillColor(this.COLORS.navy);
    doc.rect(0, 0, pageWidth, 64, 'F');

    doc.setFillColor(this.COLORS.cyan);
    doc.rect(0, 0, 7, 64, 'F');

    doc.setTextColor(this.COLORS.white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(title, 42, 39);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor('#CBD5E1');
    doc.text('Sistema Interno Empresarial - Demo', pageWidth - 42, 39, {
      align: 'right'
    });
  }

  private drawPageNumbers(doc: jsPDF, pageWidth: number, pageHeight: number): void {
    const totalPages = doc.getNumberOfPages();

    for (let i = 2; i <= totalPages; i++) {
      doc.setPage(i);

      doc.setDrawColor(this.COLORS.border);
      doc.line(42, pageHeight - 46, pageWidth - 42, pageHeight - 46);

      doc.setTextColor(this.COLORS.muted);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);

      doc.text('Informe mensual de gestion - Demo operativo', 42, pageHeight - 26);
      doc.text(`Pagina ${i - 1} de ${totalPages - 1}`, pageWidth - 42, pageHeight - 26, {
        align: 'right'
      });
    }
  }

  /* =========================================================
     PAGINA 1 - RESUMEN
  ========================================================= */
  private drawExecutiveSummary(doc: jsPDF, pageWidth: number): void {
    let y = 104;

    this.sectionTitle(
      doc,
      'Resumen general',
      'Vista ejecutiva del comportamiento mensual de la operacion.',
      42,
      y
    );

    y += 54;

    this.infoBox(
      doc,
      42,
      y,
      pageWidth - 84,
      78,
      'Durante el periodo analizado, la operacion mantuvo estabilidad y trazabilidad. Se observan mejoras en cierre de casos y tiempos promedio, con oportunidades claras de optimizacion operativa por area.'
    );

    y += 116;

    this.metricCard(doc, 42, y, 116, 74, '22', 'Casos creados', this.COLORS.cyan);
    this.metricCard(doc, 176, y, 116, 74, '+8%', 'Variacion mensual', this.COLORS.violet);
    this.metricCard(doc, 310, y, 116, 74, '74%', 'Tasa de cierre', this.COLORS.green);
    this.metricCard(doc, 444, y, 106, 74, '3.2 d', 'Resolucion prom.', this.COLORS.yellow);

    y += 112;

    autoTable(doc, {
      startY: y,
      head: [['Metrica', 'Valor', 'Lectura ejecutiva']],
      body: [
        ['Casos creados', '22', 'Volumen controlado para el periodo demo.'],
        ['Variacion mensual', '+8%', 'Incremento moderado de actividad operacional.'],
        ['Tasa de cierre', '74%', 'Buen nivel de resolucion dentro del flujo simulado.'],
        ['Tiempo promedio', '3.2 dias', 'Cercano a la meta, con espacio para optimizacion.'],
        ['Meta SLA objetivo', '2.5 dias', 'Referencia esperada para mejora operativa.']
      ],
      theme: 'plain',
      margin: { left: 42, right: 42 },
      styles: {
        fontSize: 9.4,
        cellPadding: 8,
        textColor: this.COLORS.text,
        lineColor: this.COLORS.border,
        lineWidth: 0.4
      },
      headStyles: {
        fillColor: this.COLORS.navy,
        textColor: this.COLORS.white,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: '#F8FAFC'
      },
      columnStyles: {
        0: { cellWidth: 130, fontStyle: 'bold' },
        1: { cellWidth: 90, halign: 'center' },
        2: { cellWidth: 'auto' }
      }
    });

    const finalY = this.getLastTableY(doc) + 28;

    this.callout(
      doc,
      42,
      finalY,
      pageWidth - 84,
      'Lectura sugerida',
      'La demo muestra como un sistema interno puede centralizar datos, controlar estados, generar reportes y entregar trazabilidad operativa sin depender de procesos manuales dispersos.'
    );
  }

  /* =========================================================
     PAGINA 2 - DISTRIBUCION
  ========================================================= */
  private drawOperationalDistribution(doc: jsPDF, pageWidth: number): void {
    let y = 104;

    this.sectionTitle(
      doc,
      'Distribucion por area',
      'Carga operacional simulada segun areas principales del sistema.',
      42,
      y
    );

    y += 58;

    this.drawBar(doc, 42, y, 'Juridico', 37, this.COLORS.cyan);
    this.drawBar(doc, 42, y + 42, 'Operaciones', 33, this.COLORS.violet);
    this.drawBar(doc, 42, y + 84, 'Atencion', 30, this.COLORS.green);

    y += 156;

    autoTable(doc, {
      startY: y,
      head: [['Area', '% de carga', 'Interpretacion']],
      body: [
        ['Juridico', '37%', 'Mayor concentracion operacional del periodo.'],
        ['Operaciones', '33%', 'Carga relevante asociada a gestion interna.'],
        ['Atencion', '30%', 'Volumen estable de solicitudes y seguimiento.']
      ],
      theme: 'plain',
      margin: { left: 42, right: 42 },
      styles: {
        fontSize: 9.4,
        cellPadding: 8,
        textColor: this.COLORS.text,
        lineColor: this.COLORS.border,
        lineWidth: 0.4
      },
      headStyles: {
        fillColor: this.COLORS.navy,
        textColor: this.COLORS.white,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: '#F8FAFC'
      },
      columnStyles: {
        0: { cellWidth: 120, fontStyle: 'bold' },
        1: { cellWidth: 90, halign: 'center' },
        2: { cellWidth: 'auto' }
      }
    });

    y = this.getLastTableY(doc) + 46;

    this.sectionTitle(
      doc,
      'Backlog por estado',
      'Distribucion de casos segun avance dentro del flujo.',
      42,
      y
    );

    y += 58;

    autoTable(doc, {
      startY: y,
      head: [['Estado', 'Cantidad', 'Observacion']],
      body: [
        ['Nuevo', '6', 'Casos ingresados pendientes de primera revision.'],
        ['En gestion', '9', 'Casos actualmente trabajados por el equipo.'],
        ['En validacion', '3', 'Casos en etapa previa a cierre.'],
        ['Cerrado', '22', 'Casos finalizados dentro del periodo demo.']
      ],
      theme: 'plain',
      margin: { left: 42, right: 42 },
      styles: {
        fontSize: 9.4,
        cellPadding: 8,
        textColor: this.COLORS.text,
        lineColor: this.COLORS.border,
        lineWidth: 0.4
      },
      headStyles: {
        fillColor: this.COLORS.navy,
        textColor: this.COLORS.white,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: '#F8FAFC'
      },
      columnStyles: {
        0: { cellWidth: 120, fontStyle: 'bold' },
        1: { cellWidth: 90, halign: 'center' },
        2: { cellWidth: 'auto' }
      }
    });
  }

  /* =========================================================
     PAGINA 3 - RIESGOS / AUDITORIA
  ========================================================= */
  private drawRisksAndAudit(doc: jsPDF, pageWidth: number): void {
    let y = 104;

    this.sectionTitle(
      doc,
      'Riesgos identificados y controles',
      'Resumen de riesgos operativos y medidas de mitigacion asociadas.',
      42,
      y
    );

    y += 58;

    autoTable(doc, {
      startY: y,
      head: [['Riesgo', 'Impacto', 'Mitigacion']],
      body: [
        [
          'Crecimiento de backlog en periodos peak',
          'Medio',
          'Priorizacion por estado, seguimiento por SLA y visibilidad por dashboard.'
        ],
        [
          'Dependencia de flujos manuales',
          'Medio',
          'Estandarizacion de estados, comentarios y plantillas operativas.'
        ],
        [
          'Errores de permisos o configuracion',
          'Alto',
          'Control de roles, permisos por modulo y auditoria de acciones relevantes.'
        ]
      ],
      theme: 'plain',
      margin: { left: 42, right: 42 },
      styles: {
        fontSize: 9.2,
        cellPadding: 8,
        overflow: 'linebreak',
        textColor: this.COLORS.text,
        lineColor: this.COLORS.border,
        lineWidth: 0.4
      },
      headStyles: {
        fillColor: this.COLORS.navy,
        textColor: this.COLORS.white,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: '#F8FAFC'
      },
      columnStyles: {
        0: { cellWidth: 165, fontStyle: 'bold' },
        1: { cellWidth: 70, halign: 'center' },
        2: { cellWidth: 'auto' }
      },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 1) {
          const value = String(data.cell.raw);

          if (value === 'Alto') {
            data.cell.styles.textColor = this.COLORS.red;
            data.cell.styles.fontStyle = 'bold';
          }

          if (value === 'Medio') {
            data.cell.styles.textColor = '#B45309';
            data.cell.styles.fontStyle = 'bold';
          }
        }
      }
    });

    y = this.getLastTableY(doc) + 46;

    this.sectionTitle(
      doc,
      'Extracto de auditoria',
      'Eventos recientes registrados dentro del flujo simulado.',
      42,
      y
    );

    y += 58;

    autoTable(doc, {
      startY: y,
      head: [['Momento', 'Actor', 'Accion']],
      body: [
        ['Evento reciente', 'Supervisor', 'Cambio de estado: En gestion -> En validacion'],
        ['Evento reciente', 'Operador', 'Adjunta evidencia y comentario (Caso #1842)'],
        ['Evento reciente', 'Administrador', 'Actualiza permisos del rol Operador'],
        ['Evento reciente', 'Supervisor', 'Cierre de caso con resolucion']
      ],
      theme: 'plain',
      margin: { left: 42, right: 42 },
      styles: {
        fontSize: 9.2,
        cellPadding: 8,
        overflow: 'linebreak',
        halign: 'left',
        valign: 'middle',
        textColor: this.COLORS.text,
        lineColor: this.COLORS.border,
        lineWidth: 0.4
      },
      headStyles: {
        fillColor: this.COLORS.navy,
        textColor: this.COLORS.white,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: '#F8FAFC'
      },
      columnStyles: {
        0: { cellWidth: 110 },
        1: { cellWidth: 95, fontStyle: 'bold' },
        2: { cellWidth: 'auto' }
      }
    });

    const finalY = this.getLastTableY(doc) + 30;

    this.callout(
      doc,
      42,
      finalY,
      pageWidth - 84,
      'Cierre del informe',
      'Este reporte demuestra como el sistema puede consolidar informacion operacional, generar trazabilidad y entregar una lectura ejecutiva clara para la toma de decisiones.'
    );
  }

  /* =========================================================
     HELPERS VISUALES
  ========================================================= */
  private sectionTitle(
    doc: jsPDF,
    title: string,
    subtitle: string,
    x: number,
    y: number
  ): void {
    doc.setTextColor(this.COLORS.text);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(title, x, y);

    doc.setFillColor(this.COLORS.cyan);
    doc.roundedRect(x, y + 10, 52, 4, 2, 2, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(this.COLORS.muted);
    doc.text(subtitle, x, y + 31, {
      maxWidth: 480
    });
  }

  private infoBox(
    doc: jsPDF,
    x: number,
    y: number,
    width: number,
    height: number,
    text: string
  ): void {
    doc.setFillColor(this.COLORS.panel);
    doc.setDrawColor(this.COLORS.border);
    doc.roundedRect(x, y, width, height, 14, 14, 'FD');

    doc.setTextColor(this.COLORS.slate);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.2);
    doc.text(text, x + 18, y + 26, {
      maxWidth: width - 36,
      lineHeightFactor: 1.35
    });
  }

  private metricCard(
    doc: jsPDF,
    x: number,
    y: number,
    width: number,
    height: number,
    value: string,
    label: string,
    accent: string
  ): void {
    doc.setFillColor(this.COLORS.white);
    doc.setDrawColor(this.COLORS.border);
    doc.roundedRect(x, y, width, height, 14, 14, 'FD');

    doc.setFillColor(accent);
    doc.roundedRect(x, y, width, 7, 14, 14, 'F');

    doc.setTextColor(this.COLORS.text);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text(value, x + 16, y + 36);

    doc.setTextColor(this.COLORS.muted);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(label, x + 16, y + 56, {
      maxWidth: width - 28
    });
  }

  private drawBar(
    doc: jsPDF,
    x: number,
    y: number,
    label: string,
    value: number,
    color: string
  ): void {
    const barWidth = 360;
    const barHeight = 13;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(this.COLORS.text);
    doc.text(label, x, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(this.COLORS.muted);
    doc.text(`${value}%`, x + 430, y, {
      align: 'right'
    });

    doc.setFillColor('#E2E8F0');
    doc.roundedRect(x, y + 10, barWidth, barHeight, 7, 7, 'F');

    doc.setFillColor(color);
    doc.roundedRect(x, y + 10, barWidth * (value / 100), barHeight, 7, 7, 'F');
  }

  private callout(
    doc: jsPDF,
    x: number,
    y: number,
    width: number,
    title: string,
    text: string
  ): void {
    doc.setFillColor('#EFF6FF');
    doc.setDrawColor('#BFDBFE');
    doc.roundedRect(x, y, width, 86, 14, 14, 'FD');

    doc.setTextColor(this.COLORS.blue);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(title, x + 18, y + 28);

    doc.setTextColor(this.COLORS.slate);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.4);
    doc.text(text, x + 18, y + 50, {
      maxWidth: width - 36,
      lineHeightFactor: 1.35
    });
  }

  private getLastTableY(doc: jsPDF): number {
    return (doc as any).lastAutoTable?.finalY ?? 0;
  }
}