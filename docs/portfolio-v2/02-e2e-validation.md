# Validación E2E del portafolio

Se añaden pruebas Playwright independientes del paquete Angular. Chromium escritorio y emulación Pixel 7. Cada ejecución verifica entrada, recarga, evidencia profesional, enlaces, selector, contextos comerciales, modales e iframe, y ausencia de desbordamiento global en la entrada directa.

Los servicios externos de ControlLex se simulan mediante interceptación localizada para mantener repetibilidad: estas pruebas NO certifican disponibilidad de Render, autenticación real, datos ni flujos del backend. Tampoco prueban el hosting Vercel ni constituyen una auditoría completa de accesibilidad. El acceso público a /tecnico, los tres recorridos reales de ControlLex y la revisión de capturas siguen siendo criterios de aceptación antes de producción.

Ejecutar en Windows/Linux desde clientapp tras npm ci:

```sh
npm install --prefix e2e --no-audit --no-fund
npm --prefix e2e run install:chromium
npm --prefix e2e test
```

En CI se conserva el reporte HTML y la evidencia de escritorio/móvil. No se alteran dependencias de producción, servicio de demos, configuración Vercel ni main. El paquete de test fija la versión de Playwright; falta consolidar el lockfile independiente tras la primera instalación exitosa.

## Corrección de la primera ejecución

La primera ejecución (11/16) detectó un localizador ambiguo en el menú y tres cierres de modal que no desmontaban el componente en escritorio. Se usa el nombre exacto del botón, se respeta la preferencia de movimiento reducido, y se emite el cierre dentro de la zona de Angular. Se comprueba también la liberación del scroll y reapertura con animaciones normales. La nueva ejecución debe confirmar la hipótesis; no se considera validada hasta contar con el resultado.

## Segunda ejecución (16/18)

Compilación y pruebas unitarias correctas. Seis cierres de demo y reapertura con animaciones pasaron en escritorio/móvil. Los dos fallos del selector indican que `article` intercepta los clics sobre su botón. El pseudo-elemento decorativo `.card::after` cubre la tarjeta; se desactiva su captura de puntero sin alterar sus estilos visuales. Se elimina el rol de botón y tabindex redundante del article; el botón nativo sigue siendo accesible por teclado y toda la tarjeta conserva su clic. Pendiente verificar la tercera ejecución.

## Tercera ejecución (16/18) y siguiente iteración
La navegación desde el selector ahora llega correctamente a /tecnico y vuelve al menú. El localizador final encontraba dos encabezados durante la transición de rutas; se espera una única coincidencia antes de verificar visibilidad. Se agregan casos de detalle profesional nativo y referencia Express con parámetros ref y focus, en los dos perfiles Playwright. Se requiere nueva ejecución antes de dar por aceptada la entrega.
