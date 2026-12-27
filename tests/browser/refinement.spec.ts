import { test, expect } from '@playwright/test';
import { featuredProjects, curatedRepositories } from '../../src/data/profile';
import feeds from '../../src/data/feeds/snapshot.json' with { type: 'json' };
import { heroStories } from '../../src/data/hero-stories';
import { selectFeedEntries } from '../../src/lib/feeds/select';
import { validateSnapshot, type Snapshot } from '../../src/lib/feeds/model';
import { localeTags, locales, route } from '../../src/i18n';

validateSnapshot(feeds);
const feedSnapshot: Snapshot = feeds;
const routes = ['', 'about/', 'projects/', 'speaking/', 'events/'];

test('all WordPress links open isolated new tabs, including mobile navigation and article cards', async ({
  page,
  context,
  isMobile,
}) => {
  await context.route(
    /^https:\/\/(?:(?:www\.)?elbruno\.com|brunocapuano\.wordpress\.com)(?:\/|$)/,
    (route) => route.fulfill({ contentType: 'text/html', body: '<title>Blog destination</title>' }),
  );
  for (const prefix of ['/', '/es/']) {
    for (const route of routes) {
      await page.goto(`${prefix}${route}`);
      const original = page.url();
      const links = page.locator(
        'a[href^="https://elbruno.com"], a[href^="https://brunocapuano.wordpress.com"]',
      );
      await expect(page.locator('nav a[href="https://brunocapuano.wordpress.com"]')).toHaveCount(1);
      expect(await links.count()).toBeGreaterThan(0);
      if (!route) {
        for (const article of selectFeedEntries(feedSnapshot.entries, 'blog'))
          await expect(page.locator(`a[href="${article.url}"]`)).toHaveCount(1);
      }
      for (const link of await links.all()) {
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        if (isMobile && (await link.evaluate((element) => !!element.closest('nav'))))
          await page.locator('.mobile-toggle').click();
        const popupEvent = context.waitForEvent('page');
        await link.click();
        const popup = await popupEvent;
        await popup.waitForLoadState('domcontentloaded');
        expect(popup.url()).toBe(new URL((await link.getAttribute('href'))!).href);
        expect(await popup.evaluate(() => window.opener)).toBeNull();
        expect(page.url()).toBe(original);
        await popup.close();
        if (
          isMobile &&
          (await page.locator('.mobile-toggle').getAttribute('aria-expanded')) === 'true'
        )
          await page.locator('.mobile-toggle').click();
      }
      for (const link of await page.locator('a[href^="/"]').all())
        await expect(link).not.toHaveAttribute('target', '_blank');
    }
  }
});

test('curated portfolio and API repository cards retain distinct stable orders and verified URLs', async ({
  page,
  isMobile,
}) => {
  for (const prefix of ['/', '/es/']) {
    await page.goto(prefix);
    const featured = page.locator('#featured-projects');
    await expect(featured.locator('h3')).toHaveText(
      featuredProjects.map((project) => project.name),
    );
    const github = page.locator('#from-github');
    expect(
      await github
        .locator('h3 a')
        .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href'))),
    ).toEqual(curatedRepositories.map((project) => project.url));
    for (const project of featuredProjects) {
      const link = 'website' in project ? project.website : project.url;
      await expect(featured.locator(`h3 a[href="${link}"]`)).toHaveCount(1);
    }
    await expect(featured).not.toContainText('PromptDot');
    await expect(github).not.toContainText('PromptDot');
    const cards = await featured.locator('.project-card').all();
    const first = (await cards[0].boundingBox())!;
    const second = (await cards[1].boundingBox())!;
    expect(isMobile ? second.y > first.y : Math.abs(second.y - first.y) < 1).toBe(true);
  }
});

test('Swarm appears with its artwork and links on both localized project pages', async ({
  page,
}) => {
  for (const prefix of ['/', '/es/']) {
    await page.goto(`${prefix}projects/`);
    const card = page.locator('.project-card').filter({ hasText: 'ElBruno.MAF.Swarm' });
    await expect(card).toHaveCount(1);
    await expect(card.locator('h3 a')).toHaveAttribute(
      'href',
      'https://elbruno.github.io/ElBruno.MAF.Swarm/',
    );
    await expect(card.locator('.small-link')).toHaveAttribute(
      'href',
      'https://github.com/elbruno/ElBruno.MAF.Swarm',
    );
    const image = card.locator('img');
    await expect(image).toHaveAttribute('src', '/assets/illustration/project-swarm.jpg');
    await expect(image).toHaveJSProperty('complete', true);
    expect(
      await image.evaluate((element: HTMLImageElement) => element.naturalWidth),
    ).toBeGreaterThan(0);
  }
});

test('the latest project and completed robot have artwork and working links', async ({ page }) => {
  for (const prefix of ['/', '/es/']) {
    await page.goto(prefix);
    const carousel = page.locator('[data-hero-carousel]');
    await carousel.locator('[data-story-index="1"]').click();
    const latest = carousel.locator('.story-slide:not([hidden])');
    await expect(latest).toHaveAttribute('data-story', 'swarm');
    await expect(latest.locator('figcaption a')).toHaveAttribute(
      'href',
      'https://elbruno.github.io/ElBruno.MAF.Swarm/',
    );
    const robot = page.locator('#featured-projects .project-card').filter({
      hasText: 'New Year New Bot',
    });
    await expect(robot.locator('img')).toHaveAttribute(
      'src',
      '/assets/illustration/project-new-year-new-bot.webp',
    );
    await expect(robot).not.toContainText(prefix === '/' ? 'Coming soon' : 'Próximamente');
  }
});

test('all supported locales render every page, language links, and localized carousel content', async ({
  page,
}) => {
  for (const locale of locales) {
    for (const routePage of ['', 'about', 'projects', 'speaking', 'events'] as const) {
      const path = route(locale, routePage);
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', localeTags[locale]);
      for (const language of locales)
        await expect(page.locator(`link[hreflang="${localeTags[language]}"]`)).toHaveAttribute(
          'href',
          `https://elbruno.com${route(language, routePage)}`,
        );
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
    await page.goto(route(locale));
    const carousel = page.locator('[data-hero-carousel]');
    await carousel.locator('[data-story-index="1"]').click();
    await expect(carousel.locator('.story-slide:not([hidden]) strong')).toHaveText(
      heroStories[1].text[locale].title,
    );
  }
});

test('every slide fills its frame with a photograph or illustration and embeds all controls above its caption', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const root = page.locator('[data-hero-carousel]');
  for (let index = 0; index < heroStories.length; index++) {
    await root.locator(`[data-story-index="${index}"]`).click();
    await expect(root).toHaveAttribute('data-active-slide', String(index + 1));
    const frame = root.locator('.story-slide:not([hidden]) .story-frame');
    expect(
      await frame.evaluate((element) => {
        const image = element.querySelector('img')!;
        const style = getComputedStyle(image);
        const background = getComputedStyle(element, '::before');
        const box = element.getBoundingClientRect();
        return {
          filled:
            style.objectFit === 'cover' ||
            (background.backgroundImage.includes(image.getAttribute('src')!) &&
              background.backgroundSize === 'cover' &&
              background.filter.includes('blur')),
          ratio: box.width / box.height,
        };
      }),
    ).toMatchObject({
      filled: heroStories[index].id !== 'developer',
      ratio: expect.closeTo(16 / 11, 2),
    });
    const bounds = (await frame.boundingBox())!;
    for (const control of await root.locator('button').all()) {
      const box = (await control.boundingBox())!;
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x).toBeGreaterThanOrEqual(bounds.x);
      expect(box.y).toBeGreaterThanOrEqual(bounds.y);
      expect(box.x + box.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
      expect(box.y + box.height).toBeLessThanOrEqual(bounds.y + bounds.height + 1);
    }
    if (heroStories[index].backgroundMode === 'photo')
      await expect(frame.locator('img')).toHaveCSS('object-fit', 'contain');
  }
});

test('all bilingual captions remain unclipped at narrow and intermediate responsive widths', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const prefix of ['/', '/es/']) {
      await page.goto(prefix);
      for (let index = 0; index < heroStories.length; index++) {
        await page.locator(`[data-story-index="${index}"]`).click();
        await expect(page.locator('[data-hero-carousel]')).toHaveAttribute(
          'data-active-slide',
          String(index + 1),
        );
        expect(
          await page
            .locator('.story-slide:not([hidden]) figcaption')
            .evaluate((caption) => caption.scrollHeight <= caption.clientHeight),
          `${prefix}, ${width}px, story ${index + 1}`,
        ).toBe(true);
      }
    }
  }
});
