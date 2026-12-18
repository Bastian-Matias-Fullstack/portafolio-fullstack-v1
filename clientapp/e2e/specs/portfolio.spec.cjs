const { test, expect } = require('@playwright/test');

const repo = 'https://github.com/Bastian-Matias-Fullstack/ControlLex-demo';
const portfolio = 'https://github.com/Bastian-Matias-Fullstack/portafolio-fullstack-v1';
const heading = 'Desarrollo de software .NET y Angular';
const modules = ['casos', 'roles', 'usuarios'];

test.beforeEach(async ({ page }) => {
  // Stub only the external demo, not Angular routing or interactions.
  // Live availability and end-to-end domain flows are a separate acceptance test.
  await page.route('https://legalapp-demo.onrender.com/**', async route => {
    const url = new URL(route.request().url());
    if (url.pathname === '/api/system/warmup') {
      await route.fulfill({ status: 200, contentType: 'application/json',
        headers: { 'access-control-allow-origin': '*' }, body: '{"ready":true}' });
    } else if (url.pathname === '/login.html') {
      await route.fulfill({ status: 200, contentType: 'text/html',
        body: '<!doctype html><html><body>Stub de integración: '+url.searchParams.get('demo')+'</body></html>' });
    } else {
      await route.abort();
    }
  });
});

test('entrada directa, trayectoria, enlaces y recarga', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.goto('/tecnico');
  expect(response.status()).toBe(200);
  await expect(page.getByRole('heading', { name: heading })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Trayectoria profesional' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /AFP ProVida/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /SII Group/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Grupo Expro/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Freelance/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Portafolio web · Angular 20' })).toBeVisible();
  await expect(page.locator('.professional-details')).toHaveCount(4);
  await expect(page.locator('.professional-details[open]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Revisar código y pruebas' })).toHaveAttribute('href', repo);
  await expect(page.getByRole('link', { name: 'Código Angular de este portafolio' })).toHaveAttribute('href', portfolio);
  await expect(page.getByRole('link', { name: 'Contacto profesional', exact: true })).toHaveAttribute('href', /^mailto:/);
  await expect(page.locator('a[href="https://www.linkedin.com/in/bastian-espinoza-dotnet/"]')).toHaveCount(1);
  await expect(page.locator('#empresas-reference-entry, #express-reference-entry, #guia-reference-entry')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('heading', { name: heading })).toBeVisible();
  await expect(page).toHaveURL(/\/tecnico$/);
  await page.evaluate(() => document.fonts.ready);
  const widths = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth }));
  expect(widths.content, 'No debe existir scroll horizontal global').toBeLessThanOrEqual(widths.viewport + 2);
  await testInfo.attach('seleccion-tecnica', { body: await page.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
  expect(errors).toEqual([]);
});

test('navegación desde selector y vuelta al menú', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ver perfil técnico', exact: true }).click();
  await expect(page).toHaveURL(/\/tecnico$/);
  await expect(page.getByRole('heading', { name: heading })).toBeVisible();
  await page.getByRole('button', { name: 'Volver al menú' }).click();
  await expect(page).toHaveURL(/\/$/);
  const menuHeading = page.getByRole('heading', { name: 'Perfil Técnico / Evaluación', exact: true });
  await expect(menuHeading).toHaveCount(1);
  await expect(menuHeading).toBeVisible();
});

for (const [origin, banner, destination] of [
  ['empresas', 'empresas', 'empresas'],
  ['express', 'express', 'servicios'],
  ['guia', 'guia', 'explorar'],
]) {
  test('preserva el contexto comercial: '+origin, async ({ page }) => {
    await page.goto('/tecnico?from='+origin);
    const entry = page.locator('#'+banner+'-reference-entry');
    await expect(entry).toBeVisible();
    await expect(page.getByRole('heading', { name: heading })).toHaveCount(0);
    await entry.locator('button.btn-ghost').click();
    await expect(page).toHaveURL(new RegExp('/'+destination+'(?:#.*)?$'));
  });
}

for (const moduleId of modules) {
  test('modal, repositorio y URL directa: '+moduleId, async ({ page }) => {
    await page.goto('/tecnico');
    const card = page.locator('#modulo-'+moduleId);
    const direct = 'https://legalapp-demo.onrender.com/login.html?demo='+moduleId;
    await expect(card.getByRole('link', { name: 'Abrir en otra pestaña' })).toHaveAttribute('href', direct);
    await card.getByRole('button', { name: 'Abrir demo técnica' }).click();
    const modal = page.locator('app-modal-demo');
    await expect(modal).toBeVisible();
    await expect(modal.getByRole('link', { name: 'Ver Código (GitHub)' })).toHaveAttribute('href', repo);
    await expect(modal.locator('iframe[title="Demo funcional"]')).toHaveAttribute('src', direct);
    await modal.getByRole('button', { name: 'Cerrar demo', exact: true }).click();
    await expect(modal).toHaveCount(0);
    await expect(page.locator('body')).not.toHaveClass(/no-scroll/);
    await expect(page.locator('html')).not.toHaveClass(/no-scroll/);
  });
}

test('cierre de demo con animaciones habilitadas y reapertura', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/tecnico');
  const open = page.locator('#modulo-casos').getByRole('button', { name: 'Abrir demo técnica' });
  const modal = page.locator('app-modal-demo');
  for (let i = 0; i < 2; i++) {
    await open.click();
    await expect(modal.locator('iframe[title="Demo funcional"]')).toHaveAttribute('src', /demo=casos/);
    await modal.getByRole('button', { name: 'Cerrar demo', exact: true }).click();
    await expect(modal).toHaveCount(0);
    await expect(page.locator('body')).not.toHaveClass(/no-scroll/);
  }
});

test('detalle profesional desplegable y lectura por teclado', async ({ page }) => {
  await page.goto('/tecnico');
  const details = page.locator('.professional-details').first();
  const summary = details.locator('summary');
  const evidence = details.getByText(/compras confirmadas, productos, SKU/);
  await expect(evidence).toBeHidden();
  await summary.focus();
  await summary.press('Enter');
  await expect(details).toHaveAttribute('open', '');
  await expect(evidence).toBeVisible();
  await summary.press('Enter');
  await expect(evidence).toBeHidden();
});

test('referencia Express real con foco conserva el contexto', async ({ page }) => {
  await page.goto('/tecnico?from=express&ref=real&focus=casos');
  await expect(page.locator('#express-reference-entry')).toBeVisible();
  await expect(page.locator('#express-reference-entry h3')).toContainText('referencia real');
  await expect(page.locator('.professional-details')).toHaveCount(0);
  await expect(page.locator('#modulo-casos')).toBeVisible();
  await expect.poll(async () => await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});
