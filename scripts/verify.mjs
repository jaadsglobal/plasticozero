import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';

const origin = process.env.TEST_URL || 'http://127.0.0.1:3137';
const browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined), headless: true });
const errors = [];
try {
  for (const width of [1440, 1024, 768, 390, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(origin, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('.hero h1').textContent(), 'Descubre cómo tu empresa puede participar en iniciativas de recuperación de plástico.');
    assert.equal(await page.locator('.hero-lead').textContent(), 'Conoce cómo Corsair Group aborda la recuperación y transformación de residuos plásticos y descubre qué son los créditos CSR26.');
    assert.equal(await page.locator('.hero-description').textContent(), 'Núria Gelabert te ayuda a comprender el proyecto, resolver tus dudas y evaluar su posible aplicación en tu organización.');
    assert.equal(await page.locator('a[href="https://www.linkedin.com/in/nuria-gelabert/"]').count(), 2);
    assert.equal(await page.locator('html').getAttribute('lang'), 'es');
    assert.deepEqual(await page.locator('main > section').evaluateAll(sections => sections.map(section => section.id)), ['inicio', 'proyecto', 'nuria', 'csr26', 'como-funciona', 'organizaciones', 'transparencia', 'preguntas', 'contacto']);
    assert.equal(await page.locator('#transparencia .document-link').count(), 2);
    assert.equal(await page.locator('#transparencia .document-card').last().locator('a').count(), 0);
    assert.equal(await page.locator('input[name="organization"]').evaluate(input => input.required), false);
    assert.equal(await page.locator('input[name="role"], select[name="organizationType"]').count(), 0);
    const faqData = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts => scripts.map(script => JSON.parse(script.textContent)).find(data => data['@type'] === 'FAQPage'));
    assert.equal(faqData.mainEntity.length, await page.locator('#preguntas details').count());
    for (const [index, faq] of faqData.mainEntity.entries()) {
      assert.equal(await page.locator('#preguntas details').nth(index).locator('p').textContent(), faq.acceptedAnswer.text);
    }
    if (width <= 650) {
      const stepBoxes = await page.locator('.process-optimized .step').evaluateAll(steps => steps.map(step => ({top: step.getBoundingClientRect().top, left: step.getBoundingClientRect().left})));
      assert.ok(stepBoxes.every((box, index) => !index || (box.top > stepBoxes[index - 1].top && box.left === stepBoxes[index - 1].left)), 'El proceso debe ser vertical en móvil');
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}px`);
    assert.ok(await page.locator('link[rel="canonical"]').getAttribute('href'));
    const badLinks = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute('href')).filter(href => href.length > 1 && !document.getElementById(href.slice(1))));
    assert.deepEqual(badLinks, []);
    await page.screenshot({ path: `/tmp/nuria-${width}.png`, fullPage: true });
    await page.screenshot({ path: `/tmp/nuria-hero-${width}.png` });
    await page.locator('#nuria').screenshot({ path: `/tmp/nuria-portrait-${width}.png` });
    if (width === 390) {
      await page.getByRole('button', { name: 'Abrir menú' }).click();
      await page.getByRole('navigation', { name: 'Navegación móvil' }).getByRole('link', { name: 'Sobre Núria' }).click();
      assert.equal(await page.getByRole('button', { name: 'Abrir menú' }).getAttribute('aria-expanded'), 'false');
      await page.locator('#preguntas details').first().locator('summary').click();
      assert.notEqual(await page.locator('#preguntas details').first().getAttribute('open'), null);
      await page.locator('#contacto').scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      assert.equal(await page.locator('.mobile-bottom-cta').count(), 0);
      const form = page.locator('form');
      await form.locator('button[type="submit"]').click();
      assert.equal(await form.locator('.form-success').count(), 0);
      await page.getByLabel('Nombre completo *', { exact: true }).fill('Persona de prueba');
      await page.getByLabel('Correo electrónico *').fill('prueba@example.com');
      await page.getByLabel('¿Qué te interesa conocer? *').selectOption({ label: 'Información sobre CSR26' });
      const privacy = form.locator('input[name="privacy"]');
      const marketing = form.locator('input[name="marketing"]');
      assert.equal(await privacy.isChecked(), false);
      assert.equal(await marketing.isChecked(), false);
      await privacy.check();
      const submissions = [];
      page.on('request', req => { if (req.method() === 'POST') submissions.push(req.url()); });
      await form.locator('button[type="submit"]').click();
      await page.getByText('Validación completada.').waitFor();
      assert.deepEqual(submissions, []);
      assert.equal(await form.locator('input[name="organization"]').inputValue(), '');
      await page.getByLabel('Nombre completo *', { exact: true }).fill('  ');
      await form.locator('button[type="submit"]').click();
      assert.equal(await form.locator('.form-success').count(), 0);
      assert.equal(await form.locator('input[name="name"]').evaluate(input => input.checkValidity()), false);
      await page.getByLabel('Nombre completo *', { exact: true }).fill('Persona de prueba');
      await form.locator('input[name="website"]').evaluate(input => { input.value = 'spam'; input.dispatchEvent(new Event('input', {bubbles: true})); });
      await form.locator('button[type="submit"]').click();
      assert.equal(await form.locator('.form-success').count(), 0, 'El honeypot debe impedir una confirmación');
      assert.equal(await page.evaluate(() => window.dataLayer?.length || 0), 0);
    }
    const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    const violations = accessibility.violations.map(item => ({ id: item.id, impact: item.impact, nodes: item.nodes.map(node => node.target) }));
    console.log(JSON.stringify({ width, accessibility: violations }));
    assert.deepEqual(violations, [], `Accessibility violations at ${width}px`);
    await context.close();
  }
  const page = await browser.newPage();
  for (const route of ['/aviso-legal/', '/privacidad/', '/cookies/', '/sitemap.xml', '/robots.txt', '/opengraph-image']) {
    const response = await page.goto(origin + route);
    assert.equal(response.status(), 200, route);
  }
  await page.goto(origin + '/cookies/');
  await page.getByRole('button', { name: 'Permitir analítica' }).click();
  assert.equal(await page.evaluate(() => localStorage.getItem('ng-analytics-consent')), 'accepted');
  await page.getByRole('button', { name: 'Rechazar analítica' }).click();
  assert.equal(await page.evaluate(() => localStorage.getItem('ng-analytics-consent')), 'rejected');
  assert.deepEqual(errors, []);
  console.log('PASS: navegación, responsive, formulario, consentimiento, SEO y accesibilidad automática.');
} finally { await browser.close(); }
