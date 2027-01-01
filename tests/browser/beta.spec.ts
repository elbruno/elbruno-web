import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { locales, localeTags, route } from '../../src/i18n';

test('beta preserves every localized page, navigation and noindex', async ({ page }) => {
  for (const locale of locales) {
    for (const name of ['', 'about', 'projects', 'speaking', 'events'] as const) {
      const path = route(locale, name, true);
      expect((await page.goto(path))?.status(), path).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', localeTags[locale]);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
      for (const language of locales) {
        await expect(
          page.locator(`.language-switch a[hreflang="${localeTags[language]}"]`),
        ).toHaveAttribute('href', route(language, name, true));
      }
      const sameOriginLinks = await page
        .locator('nav#primary-nav a[href^="/"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect(sameOriginLinks.every((href) => href?.startsWith('/beta/'))).toBe(true);
    }
  }
});

test('beta contains the existing site and new project stories', async ({ page }) => {
  await page.goto('/beta/');
  await expect(page.locator('[data-hero-carousel]')).toBeVisible();
  await expect(page.locator('#featured-projects .project-card').first()).toContainText('Swarm');
  await expect(page.locator('#beta-stories h3')).toHaveText(['Agent Swarm', 'New Year, New Bot']);
  await expect(page.locator('#beta-topics h3')).toHaveText([
    'AI agents',
    'Local AI',
    'Robotics',
    'Developer tools',
  ]);
  await expect(page.locator('#beta-learn')).toBeVisible();
  await expect(page.locator('#from-github').getByText('coming-soon')).toHaveCount(0);
  for (const image of await page.locator('#beta-stories img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty('complete', true);
    expect(
      await image.evaluate((element: HTMLImageElement) => element.naturalWidth),
    ).toBeGreaterThan(0);
    expect(await image.getAttribute('src')).toMatch(/^\/beta\/assets\//);
  }
  await page.goto('/beta/projects/');
  await expect(page.locator('#beta-topics h3')).toHaveCount(4);
  await page.goto('/beta/speaking/');
  await expect(page.getByRole('link', { name: 'Connect on LinkedIn' }).last()).toBeVisible();
});

test('beta assets and interactions stay in the beta package', async ({ page }) => {
  const unexpected: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.origin === 'http://127.0.0.1:4321' && !url.pathname.startsWith('/beta/')) {
      unexpected.push(url.pathname);
    }
  });
  await page.goto('/beta/');
  await page.locator('[data-hero-carousel] [data-story-index="1"]').click();
  await expect(page.locator('[data-hero-carousel]')).toHaveAttribute('data-active-slide', '2');
  await page.locator('[data-robot]').click();
  await expect(page.locator('[data-robot] img')).toHaveAttribute('src', /\/beta\/assets\/robot\//);
  await page.goto('/beta/speaking/');
  const download = page.locator('a[download]').first();
  expect(await download.getAttribute('href')).toMatch(/^\/beta\/downloads\//);
  expect(unexpected).toEqual([]);
});

test('beta is absent from the sitemap, reflows and has no automated WCAG violations', async ({
  page,
  request,
}) => {
  expect(await (await request.get('/sitemap-0.xml')).text()).not.toContain('elbruno.com/beta/');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/beta/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  const audit = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(audit.violations).toEqual([]);
});
