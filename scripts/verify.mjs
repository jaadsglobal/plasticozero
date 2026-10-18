import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';

const origin = process.env.TEST_URL || 'http://127.0.0.1:3137';
const browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined), headless: true });
const errors = [];
try {
  for (const [width, height] of [[320, 740], [390, 844], [430, 932], [768, 1024], [820, 1180], [844, 390], [1024, 768], [1440, 1000], [1920, 1080]]) {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 1280, reducedMotion: 'reduce' });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(origin, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator('h1').count(), 1);
    const smallBodyText = await page.locator('.project-copy>p:not(.eyebrow), .credit-card p, .audience-card p, .document-card>p, .faq-list details>p, .form-grid input, .form-grid select, .form-grid textarea').evaluateAll(nodes => nodes.filter(el => parseFloat(getComputedStyle(el).fontSize) < 16).map(el => el.className || el.tagName));
    assert.deepEqual(smallBodyText, [], 'El contenido y los campos deben tener al menos 16 px');
    assert.equal(await page.locator('.form-submit').evaluate(el => getComputedStyle(el).justifyContent), 'center');
    assert.equal(await page.locator('.cta-pulse').count(), 2);
    assert.equal(await page.locator('.cta-pulse').first().evaluate(el => getComputedStyle(el).animationName), 'none');
    await page.emulateMedia({reducedMotion:'no-preference'});
    assert.equal(await page.locator('.cta-pulse').first().evaluate(el => getComputedStyle(el).animationName), 'cta-pulse');
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.ok(await page.locator('.hero-note').isVisible());
    assert.equal(await page.locator('.hero-note').evaluate(el => getComputedStyle(el).backgroundImage), 'none');
    assert.ok(await page.locator('.hero-note strong').evaluate(el => parseFloat(getComputedStyle(el).fontSize)) >= 16);
    const headerBoxes = await page.locator('.header .brand, .header-cta, .menu-toggle').evaluateAll(nodes => nodes.filter(el => el.getBoundingClientRect().width).map(el => { const r = el.getBoundingClientRect(); return {left:r.left,right:r.right,top:r.top,bottom:r.bottom}; }));
    for (let i=0;i<headerBoxes.length;i++) for(let j=i+1;j<headerBoxes.length;j++) { const a=headerBoxes[i],b=headerBoxes[j]; assert.ok(a.right<=b.left || b.right<=a.left || a.bottom<=b.top || b.bottom<=a.top, 'La cabecera no debe solaparse'); }
    const badTargets = await page.locator('.button, .header-cta, .menu-toggle, .professional-links>a').evaluateAll(nodes => nodes.filter(el => el.getBoundingClientRect().width && el.getBoundingClientRect().height < 44).map(el => el.className));
    assert.deepEqual(badTargets, [], 'Los controles principales deben medir al menos 44 px');
    assert.ok(await page.locator('.hero .eyebrow').evaluate(el => el.getBoundingClientRect().top) < 175, 'El contenido del hero debe empezar arriba');
    assert.ok(await page.locator('.hero-description').evaluate(el => Number.parseFloat(getComputedStyle(el).fontSize)) >= 14, 'El texto del hero debe ser legible');
    assert.equal(await page.locator('.hero h1').textContent(), 'Financia el reciclaje del plástico de tu organización. Con certificado auditado.');
    assert.equal(await page.locator('.hero-lead').textContent(), 'Un dato concreto y verificable para tu información de sostenibilidad.');
    assert.equal(await page.locator('.hero-description').textContent(), 'Calculamos cuántos kilos de plástico mueve tu organización y te explico cómo financiar su retirada y reciclaje con los créditos CSR26 de Corsair Group, con certificado auditado por un tercero independiente.');
    assert.equal(await page.locator('a[href="https://www.linkedin.com/in/nuria-gelabert/"]').count(), 2);
    assert.equal(await page.locator('html').getAttribute('lang'), 'es');
    assert.equal(await page.locator('.hero .eyebrow').textContent(), 'Empresas · Fundaciones · Asociaciones · Despachos');
    assert.equal(await page.locator('.hero-small').textContent(), ' Llamada sin compromiso para empresas, entidades y despachos profesionales.');
    assert.equal(await page.locator('.hero-bottom a').getAttribute('href'), '#proyecto');
    assert.equal(await page.locator('#como-funciona .fine-print').textContent(), 'El certificado indica los kilos retirados y reciclados a nombre de tu organización.');
    assert.equal(await page.locator('#nuria h2 em').textContent(), 'Tu contacto en Barcelona.');
    assert.equal(await page.locator('#transparencia .document-pending').count(), 0);
    assert.equal(await page.getByRole('link', {name: 'Visitar la web oficial', exact: false}).getAttribute('href'), 'https://corsairgroup.com');
    assert.equal(await page.getByRole('link', {name: 'Web oficial de Corsair Group', exact: false}).getAttribute('href'), 'https://corsairgroup.com');
    assert.deepEqual(await page.locator('main > section').evaluateAll(sections => sections.map(section => section.id)), ['inicio', 'proyecto', 'nuria', 'csr26', 'como-funciona', 'organizaciones', 'transparencia', 'preguntas', 'contacto']);
    assert.equal(await page.locator('#transparencia .document-link').count(), 2);
    assert.equal(await page.locator('#transparencia .document-card').last().locator('a').count(), 0);
    assert.equal(await page.locator('input[name="organization"]').evaluate(input => input.required), true);
    assert.equal(await page.locator('input[name="role"]').count(), 0);
    assert.equal(await page.locator('select[name="organizationType"]').evaluate(select => select.required), true);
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
    assert.equal(await page.locator('a[href*="corsairnow.com"], a[href*="csrnow.com"]').count(), 0);
    const menuRight = await page.locator('.menu-toggle').evaluate(el => el.getBoundingClientRect().right);
    if (width <= 1120) assert.ok(menuRight <= width, 'El menú debe quedar dentro de la pantalla');
    const mainButtons = await page.locator('a.button, a.header-cta, a.mobile-bottom-cta').evaluateAll(links => links.map(link => ({text: link.getAttribute('aria-label') || link.textContent.trim(), href: link.getAttribute('href')})));
    assert.ok(mainButtons.every(link => link.text === 'Reserva 15 minutos' && link.href === '#contacto'));
    const organizationOptions = await page.locator('select[name="organizationType"] option:not([disabled])').allTextContents();
    assert.deepEqual(organizationOptions, ['Empresa', 'Fundación', 'Asociación', 'Despacho profesional / autónomo', 'Otra organización']);
    assert.deepEqual(await page.locator('select[name="interest"] option:not([disabled])').allTextContents(), ['Calcular nuestra huella plástica', 'Créditos CSR26 y certificado', 'Uso en información de sostenibilidad / ESG', 'Otro']);
    const badLinks = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute('href')).filter(href => href.length > 1 && !document.getElementById(href.slice(1))));
    assert.deepEqual(badLinks, []);
    await page.screenshot({ path: `/tmp/nuria-${width}.png`, fullPage: true });
    await page.screenshot({ path: `/tmp/nuria-hero-${width}.png` });
    await page.locator('.contact-form').screenshot({path:`/tmp/nuria-form-${width}.png`});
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
      await page.getByLabel('Empresa u organización *').fill('Organización de prueba');
      await page.getByLabel('Tipo de organización *').selectOption('Empresa');
      await page.getByLabel('¿Qué te interesa conocer? *').selectOption({ label: 'Créditos CSR26 y certificado' });
      const privacy = form.locator('input[name="privacy"]');
      const marketing = form.locator('input[name="marketing"]');
      assert.equal(await privacy.isChecked(), false);
      assert.equal(await marketing.isChecked(), false);
      await privacy.check();
      const submissions = [];
      page.on('request', req => { if (req.method() === 'POST') submissions.push(req.url()); });
      await page.getByLabel('Nombre completo *', { exact: true }).fill('  ');
      await form.locator('button[type="submit"]').click();
      assert.equal(await form.locator('.form-success').count(), 0);
      assert.equal(await form.locator('input[name="name"]').evaluate(input => input.checkValidity()), false);
      await page.getByLabel('Nombre completo *', { exact: true }).fill('Persona de prueba');
      await form.locator('input[name="website"]').evaluate(input => { input.value = 'spam'; input.dispatchEvent(new Event('input', {bubbles: true})); });
      await form.locator('button[type="submit"]').click();
      assert.equal(await form.locator('.form-success').count(), 0, 'El honeypot debe impedir una confirmación');
      assert.equal(await page.evaluate(() => window.dataLayer?.length || 0), 0);
      await form.locator('input[name="website"]').evaluate(input => { input.value = ''; input.dispatchEvent(new Event('input', {bubbles: true})); });
      await form.locator('button[type="submit"]').click();
      await page.waitForURL('**/gracias/');
      await page.getByRole('heading', { name: 'Gracias por dar el siguiente paso.' }).waitFor();
      assert.ok(await page.getByText('Esta es una prueba del formulario:', {exact:false}).count());
      assert.deepEqual(submissions, []);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.screenshot({path:'/tmp/nuria-gracias-390.png',fullPage:true});
      assert.deepEqual((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag22aa']).analyze()).violations.map(item => item.id), []);
      await page.getByRole('link', {name:'Volver a la landing'}).click();
      await page.waitForURL(origin + '/');
    }
    const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    const violations = accessibility.violations.map(item => ({ id: item.id, impact: item.impact, nodes: item.nodes.map(node => node.target) }));
    console.log(JSON.stringify({ width, accessibility: violations }));
    assert.deepEqual(violations, [], `Accessibility violations at ${width}px`);
    await context.close();
  }
  const page = await browser.newPage();
  for (const route of ['/gracias/', '/aviso-legal/', '/privacidad/', '/cookies/', '/sitemap.xml', '/robots.txt', '/opengraph-image']) {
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
