# Selección técnica: entrada desde CV

## Objetivo
Una sola URL profesional, /tecnico, para las familias F y W, sin variantes de sitio por nivel. La trayectoria profesional, la experiencia freelance y las demos independientes no se confunden. No se cambia la portada ni el contenido de empresas, servicios o guía.

## Criterios de aceptación
- Abrir /tecnico sin parámetros y recargar: mostrar trayectoria, ControlLex, código y contacto sin selector previo.
- /tecnico?from=empresas, ?from=express y ?from=guia conservan presentación contextual; comprobar focus y ref con los enlaces existentes.
- Cada tarjeta abre su modal y la alternativa directa conserva demo=casos, roles o usuarios. El repo público es común a los tres módulos.
- Verificar escritorio/móvil, teclado, movimiento reducido, zoom y navegación atrás; no publicar cambios sin build exitoso y smoke test de preview.
- En producción verificar HTTPS y recarga de /tecnico fuera de sesión. Revisar demo Render y enlaces de GitHub sin iniciar sesión; una carga de iframe no demuestra que la aplicación esté operativa.
- Confirmar correo y LinkedIn contra los CV definitivos. Los CV ya apuntan a /tecnico según la revisión reportada por el usuario. Mantener la URL; comprobar la vigencia y exportaciones PDF sin editar innecesariamente los CV.

## Fuera de alcance
Carsales (pendiente validación funcional), laboratorios futuros, CV públicos descargables, migración o cambios de backend, publicación de código privado, cambios en información comercial.

## Rollback
No modificar main antes de la revisión. Revertir el commit de esta entrega si el smoke test posterior a un eventual despliegue falla. Mantener la URL anterior de CV hasta verificar la ruta directa.

## Segunda iteración editorial
- Cuatro experiencias con resumen y detalle desplegable nativo, sin atribuir a los empleadores los proyectos públicos.
- ControlLex y portafolio Angular tienen bloques de evidencia distintos. ControlLex: 121 pruebas exitosas según el README del baseline V1, no una ejecución nueva de la suite.
- Se omite la fecha exacta de ascenso en AFP mientras se mantiene la cronología general y el alcance de contribución. Se evita publicar identidad del cliente freelance o código privado.
- Mantener diseño y recorridos comerciales; CarSales y laboratorios quedan fuera hasta auditoría específica.
