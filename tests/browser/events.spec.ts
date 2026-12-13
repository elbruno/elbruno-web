import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { events } from '../../src/data/events';

test('event cards show available photos with localized descriptions on all event pages', async ({
  page,
}) => {
  const picturedEvents = events.filter((event) => event.photos?.length);
  expect(picturedEvents.length).toBeGreaterThan(0);
  for (const locale of ['en', 'es'] as const) {
    const prefix = locale === 'en' ? '/' : '/es/';
    for (const path of ['', 'speaking/', 'events/']) {
      await page.goto(`${prefix}${path}`);
      for (const id of ['prompteando-data-2026', 'netconf-lima-2026']) {
        const card = page.locator(`[data-event-id="${id}"]`);
        await expect(card).toBeVisible();
        await expect(card.locator('.event-photos img')).toHaveCount(3);
      }
      await expect(
        page.locator('[data-event-id="prompteando-data-2026"] [data-recording-link]'),
      ).toHaveText(locale === 'en' ? 'Watch the full event' : 'Ver el evento completo');
      for (const event of picturedEvents) {
        const card = page.locator(`[data-event-id="${event.id}"]`);
        if (!(await card.count())) continue;
        const photos = card.locator('.event-photos img');
        await expect(photos).toHaveCount(event.photos!.length);
        for (const [index, photo] of event.photos!.entries()) {
          const image = photos.nth(index);
          await expect(image).toHaveAttribute('src', photo.src);
          await expect(image).toHaveAttribute('alt', photo.alt[locale]);
          await expect(image.locator('..')).toHaveAttribute('href', photo.src);
          await image.scrollIntoViewIfNeeded();
          await expect
            .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
            .toBe(photo.width);
        }
      }
      for (const event of events.filter((entry) => !entry.photos?.length))
        await expect(page.locator(`[data-event-id="${event.id}"] .event-photos`)).toHaveCount(0);
    }
  }
});

test('bilingual event filters compose, announce empty selections and preserve language navigation', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-12-13T12:55:00Z') });
  for (const prefix of ['/', '/es/']) {
    await page.goto(`${prefix}events/`);
    await expect(page.locator('[data-event-group="past"] [data-event-count]')).toHaveText('(36)');
    await expect(page.locator('[data-event-group="upcoming"] [data-event-count]')).toHaveText(
      '(1)',
    );
    await expect(page.locator('[data-event-id]:visible')).toHaveCount(events.length);
    const firstLink = page.locator('[data-event-id]:visible a').first();
    await firstLink.focus();
    await page.clock.fastForward(30_000);
    await expect(firstLink).toBeFocused();
    await page.locator('[data-event-view]').selectOption('past');
    await expect(page.locator('[data-event-id]:visible')).toHaveCount(36);
    await expect(page.locator('[data-event-id="standup-copilot-cli-sdk"]')).toBeVisible();
    await expect(
      page.locator('[data-event-id="foundry-03"] [data-recording-link]'),
    ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=FJV3NSElLC4');
    await expect(
      page.locator('[data-event-id="global-ai-sarasota-keynote"] [data-recording-link]'),
    ).toHaveText(prefix === '/' ? 'Watch the full event' : 'Ver el evento completo');
    await expect(
      page.locator('[data-event-id="reactor-resilient-agents-26753"] [data-recording-link]'),
    ).toHaveCount(0);
    await page.locator('select[data-event-year]').selectOption('2026');
    await page.locator('select[data-event-type]').selectOption('conference');
    await expect(page.locator('[data-event-id]:visible')).toHaveCount(5);
    await expect(page.locator('[data-event-group="past"] [data-event-count]')).toHaveText('(5)');
    await expect(page.locator('[data-event-id]:visible').first()).toHaveAttribute(
      'data-event-id',
      'frontier-tour-utrecht',
    );
    const utrecht = page.locator('[data-event-id="frontier-tour-utrecht"]');
    await expect(utrecht.locator('h3 a')).toHaveAttribute(
      'href',
      'https://frontiertour.microsoft.com/flow/microsoft/utrecht27/sessioncatalog/page/sessioncatalog',
    );
    await expect(page.locator('[data-event-id^="dotnetconf-brk"]')).toHaveCount(0);
    await page.locator('[data-event-view]').selectOption('upcoming');
    await expect(page.locator('[data-event-id]:visible')).toHaveCount(0);
    await page.locator('select[data-event-year]').selectOption('2027');
    await expect(page.locator('[data-event-id]:visible')).toHaveCount(1);
    const toronto = page.locator(
      '[data-event-group="upcoming"] [data-event-id="frontier-tour-toronto"]',
    );
    await expect(toronto).toBeVisible();
    await expect(toronto.locator('h3 a')).toHaveAttribute(
      'href',
      'https://frontiertour.microsoft.com/flow/microsoft/toronto27/sessioncatalog/page/sessioncatalog/session/1791313774299001nqyT',
    );
    await expect(toronto.locator('.talk-date')).toHaveText(
      prefix === '/' ? 'January 13, 2027' : '13 de enero de 2027',
    );
    await expect(toronto.locator('[data-recording-link]')).toHaveCount(0);
    await page.locator('select[data-event-type]').selectOption('collaboration');
    await expect(page.locator('[data-event-id]:visible')).toHaveCount(0);
    await expect(page.locator('[data-event-group="upcoming"] [data-event-empty]')).toBeVisible();
    await page.locator('[data-event-view]').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('select[data-event-year]')).toBeFocused();
    await page
      .getByRole('link', { name: prefix === '/' ? 'ES: Español' : 'EN: English', exact: true })
      .click();
    await expect(page).toHaveURL(prefix === '/' ? '/es/events/' : '/events/');
    for (const theme of ['light', 'dark']) {
      await page.evaluate((theme) => (document.documentElement.dataset.theme = theme), theme);
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(audit.violations).toEqual([]);
    }
  }
});

test('directory moves completed sessions into the archive and respects an active filter', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-12-03T17:00:00Z') });
  await page.goto('/events/');
  await page.locator('[data-event-view]').selectOption('upcoming');
  const foundry = page.locator('[data-event-id="foundry-04"]');
  await expect(foundry.locator('[data-event-status]')).toHaveText('Scheduled now');
  await page.clock.setSystemTime(new Date('2026-12-03T18:00:00Z'));
  await page.clock.fastForward(30_000);
  await expect(foundry).toBeHidden();
  await page.locator('[data-event-view]').selectOption('past');
  await expect(foundry).toBeVisible();
  await expect(page.locator('[data-event-group="past"] [data-event-id]').first()).toHaveAttribute(
    'data-event-id',
    'foundry-04',
  );
  await expect(foundry.locator('[data-event-status]')).toHaveText('Past event');
  await expect(foundry.locator('a[href*="youtu"]')).toHaveCount(0);
});

test('events remain readable without JavaScript and reflow at small and intermediate widths', async ({
  browser,
  baseURL,
  page,
}) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const staticPage = await context.newPage();
    await staticPage.goto('/es/events/');
    await expect(staticPage.locator('[data-event-filters]')).toBeHidden();
    await expect(staticPage.locator('[data-event-id]:visible')).toHaveCount(events.length);
    await expect(staticPage.locator('[data-event-group="past"] [data-recording-link]')).toHaveCount(
      19,
    );
    await expect(
      staticPage.locator('[data-event-id="standup-copilot-cli-sdk"] time'),
    ).toHaveAttribute('datetime', '2026-01-28');
  } finally {
    await context.close();
  }
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/es/events/', '/es/']) {
      await page.goto(path);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true);
    }
  }
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/es/events/');
  await page.addStyleTag({
    content: '.page-hero h1 { font-family: monospace; font-size: 48px; }',
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});
