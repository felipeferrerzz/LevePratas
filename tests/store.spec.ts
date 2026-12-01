import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
});

test('homepage has authentic branding, eight featured jewels and no horizontal overflow', async ({ page }) => {
  await expect(page).toHaveTitle(/Leve Pratas/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Leve para todosos momentos.');
  await expect(page.locator('.product-card')).toHaveCount(8);
  await expect(page.locator('.brand img')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator('.hero-picture img')).toHaveJSProperty('complete', true);
  expect(await page.locator('.hero-picture img').evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
});

test('all thirty products and category filters work', async ({ page }) => {
  await page.getByRole('button', { name: 'Todas as joias', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(30);
  const counts: Record<string, number> = { Colares: 5, Pulseiras: 6, 'An\u00e9is': 8, Brincos: 9, Conjuntos: 2 };
  for (const [category, count] of Object.entries(counts)) {
    await page.getByRole('button', { name: category, exact: true }).click();
    await expect(page.locator('.product-card')).toHaveCount(count);
    await expect(page.getByRole('button', { name: category, exact: true })).toHaveAttribute('aria-pressed', 'true');
    for (const text of await page.locator('.product-category').allTextContents()) expect(text).toBe(category);
  }
});

test('accent-insensitive search, empty results and clear filters work', async ({ page }) => {
  const search = page.getByRole('searchbox');
  await search.fill('perolas');
  await expect(page.locator('.product-card')).toHaveCount(2);
  await expect(page.locator('.results-count')).toHaveText('2 joias encontradas');
  await search.fill('joia-inexistente');
  await expect(page.locator('.product-card')).toHaveCount(0);
  await expect(page.locator('.empty-state')).toBeVisible();
  await page.getByRole('button', { name: 'Limpar filtros e ver joias' }).click();
  await expect(search).toHaveValue('');
  await expect(page.locator('.product-card')).toHaveCount(8);
  await search.fill('papoula');
  await expect(page.locator('.product-card')).toHaveCount(1);
  await expect(page.locator('.product-price')).toContainText('139,90');
  await page.getByRole('button', { name: 'Limpar pesquisa' }).click();
  await expect(search).toBeFocused();
  await expect(page.locator('.product-card')).toHaveCount(8);
});

test('product dialog has a working gallery, keyboard navigation and focus restoration', async ({ page }) => {
  const opener = page.getByRole('button', { name: 'Ver detalhes de Colar Papoula', exact: true });
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { name: 'Colar Papoula' })).toBeVisible();
  await expect(dialog.locator('.dialog-price')).toContainText('139,90');
  await dialog.getByRole('button', { name: 'Detalhe ampliado', exact: true }).click();
  await expect(dialog.getByRole('button', { name: 'Detalhe ampliado', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(dialog.getByRole('button', { name: 'Foto original', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await dialog.getByRole('button', { name: 'Proxima foto', exact: true }).click();
  await expect(dialog.locator('.gallery-caption')).toContainText('2 / 2');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test('all contact links use the real WhatsApp and preserve the chosen product', async ({ page, context }) => {
  const interest = page.getByRole('link', { name: 'Tenho interesse em Colar Papoula', exact: true });
  const productHref = await interest.getAttribute('href');
  const productUrl = new URL(productHref!);
  expect(productUrl.origin).toBe('https://wa.me');
  expect(productUrl.pathname).toBe('/5581999140811');
  expect(productUrl.searchParams.get('text')).toContain('Colar Papoula');
  expect(productUrl.searchParams.get('text')).toContain('139,90');
  await expect(interest).toHaveAttribute('target', '_blank');
  await expect(interest).toHaveAttribute('rel', 'noopener noreferrer');

  // Intercept WhatsApp so the test never contacts the real service.
  await context.route('https://wa.me/**', (route) => route.fulfill({ contentType: 'text/plain', body: 'WhatsApp link verified' }));
  const popupPromise = page.waitForEvent('popup');
  await interest.click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(productHref!);
  await popup.close();
  await expect(page.getByRole('dialog')).toHaveCount(0);

  for (const selector of ['.header-contact', '#contato .button', '.floating-whatsapp']) {
    const url = new URL((await page.locator(selector).getAttribute('href'))!);
    expect(url.pathname).toBe('/5581999140811');
    expect(url.searchParams.get('text')).toContain('gostaria de saber mais');
  }

  await page.getByRole('button', { name: 'Ver detalhes de Colar Papoula', exact: true }).click();
  await expect(page.getByRole('dialog').getByRole('link', { name: 'Tenho interesse', exact: true })).toHaveAttribute('href', productHref!);
});

test('embedded preview iframe avoids WhatsApp block and opens helpful contact dialog', async ({ page, baseURL }) => {
  await page.setContent(`<!doctype html><html><body style="margin:0"><iframe src="${baseURL}/" style="width:100%;height:100vh;border:0"></iframe></body></html>`);
  const frame = page.frameLocator('iframe');
  await frame.getByRole('link', { name: 'Tenho interesse em Colar Papoula', exact: true }).click();
  const dialog = frame.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('+55 (81) 99914-0811')).toBeVisible();
  await expect(dialog.getByRole('textbox')).toHaveValue(/Colar Papoula.*139,90/);
  await expect(dialog.getByRole('link', { name: 'Abrir no WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/5581999140811\?text=/);
});

test('mobile menu navigates and closes correctly', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 1440) > 640, 'Mobile navigation only');
  const toggle = page.getByRole('button', { name: 'Abrir menu' });
  await toggle.click();
  await expect(page.locator('#mobile-menu').getByRole('link', { name: 'Fale com a gente', exact: true })).toHaveAttribute('href', /^https:\/\/wa\.me\/5581999140811\?text=/);
  await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mobile-menu').getByRole('link', { name: 'Nossas joias' }).click();
  await expect(page.locator('#mobile-menu')).toHaveCount(0);
  await expect(page).toHaveURL(/#catalogo$/);
  await expect(page.locator('.product-card')).toHaveCount(30);
  await toggle.click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-menu')).toHaveCount(0);
  await expect(toggle).toBeFocused();
});

test('WCAG AA audit passes for the page and product dialog', async ({ page }) => {
  for (const id of ['sobre', 'contato', 'inicio']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
  }
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(results.violations).toEqual([]);
  await page.getByRole('button', { name: 'Ver detalhes de Colar Papoula', exact: true }).click();
  const dialogResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(dialogResults.violations).toEqual([]);
  await expect(page.getByRole('dialog').getByRole('link', { name: 'Tenho interesse', exact: true })).toHaveAttribute('href', /^https:\/\/wa\.me\/5581999140811\?text=/);
});

test('layout stays within the screen from 320px to 1920px', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Breakpoint sweep only needs one browser context');
  for (const width of [320, 360, 390, 640, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), { message: `Overflow at ${width}px` }).toBe(true);
    const columns = await page.locator('.product-grid').evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(width <= 640 ? 2 : width <= 900 ? 3 : 4);
  }
});

test('contact URL generation and every original product image are valid', async ({ page }) => {
  const results = await page.evaluate(async () => {
    const contactPath = '/src/lib/contact.ts';
    const productsPath = '/src/data/products.ts';
    const { getWhatsAppUrl } = await import(contactPath);
    const { products } = await import(productsPath);
    const imageResults = await Promise.all(products.flatMap((product: { images: { src: string }[] }) => product.images).map(async (image: { src: string }) => {
      const response = await fetch(image.src);
      return response.ok && response.headers.get('content-type')?.startsWith('image/');
    }));
    return {
      emptyUrl: getWhatsAppUrl(products[0], ''),
      invalidUrl: getWhatsAppUrl(products[0], '123'),
      configuredUrl: getWhatsAppUrl(products[0], '+55 81 99914-0811'),
      defaultUrl: getWhatsAppUrl(products[0]),
      productLinks: products.map((product: { name: string }) => ({ name: product.name, url: getWhatsAppUrl(product) })),
      imageResults,
    };
  });
  expect(results.emptyUrl).toBeNull();
  expect(results.invalidUrl).toBeNull();
  const url = new URL(results.configuredUrl);
  expect(url.hostname).toBe('wa.me');
  expect(url.pathname).toBe('/5581999140811');
  expect(url.searchParams.get('text')).toContain('Colar Papoula');
  expect(results.defaultUrl).toBe(results.configuredUrl);
  expect(results.productLinks).toHaveLength(30);
  for (const product of results.productLinks) {
    const productUrl = new URL(product.url);
    expect(productUrl.pathname).toBe('/5581999140811');
    expect(productUrl.searchParams.get('text')).toContain(product.name);
  }
  expect(results.imageResults).toHaveLength(60);
  expect(results.imageResults.every(Boolean)).toBe(true);
});