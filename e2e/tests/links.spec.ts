import { test, expect } from '@playwright/test';
import '@angular/compiler';
import { Injector, runInInjectionContext } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LinkService } from '../../src/app/features/links/services/link.service';
import { ErrorService } from '../../src/app/shared/services/error.service';
import links from '../../src/app/shared/seeding/links/links.mock.json';

test('Link types are unique strings and reads do not mutate stored categories', async () => {
  const injector = Injector.create({
    providers: [{
      provide: ErrorService,
      useValue: {
        handleError: () => { throw new Error('Unexpected category lookup error'); }
      }
    }]
  });
  try {
    const service = runInInjectionContext(injector, () => new LinkService());
    const storedLinks = await firstValueFrom(service.getLinks());
    expect(storedLinks).toEqual(links);
    const expected = [...new Set(links.map(link => link.linkType))];
    const categories = await firstValueFrom(service.getLinkTypes());
    expect(categories).toEqual(expected);
    expect(await firstValueFrom(service.getLinkType(expected[0], 'LinksTest'))).toBe(expected[0]);

    categories.pop();
    expect(await firstValueFrom(service.getLinkTypes())).toEqual(expected);
  } finally {
    injector.destroy();
  }
});

test.describe('Links tests', {
  tag: '@links-tests',
}, () => {
 
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/links**', route => route.abort());
    await page.route('https://alpacamundo.blob.core.windows.net/links/**', route => route.abort());
    await page.goto('/links');
  });

  test('Bundled links are visible without backend requests', async ({ page }) => {
    const requests: string[] = [];
    page.on('request', request => {
      if (/\/api\/links(?:[/?]|$)|\/links\.mock\.json(?:[?]|$)/.test(request.url())
        || request.url().startsWith('https://alpacamundo.blob.core.windows.net/links/')) {
        requests.push(request.url());
      }
    });
    await page.reload();

    const content = page.locator('app-links-main');
    await expect(content.locator('h1')).toHaveText('Links');
    await expect(content.locator('mat-card')).toHaveCount(links.length);
    await expect(content.locator('h2')).toHaveText([...new Set(links.map(link => link.linkType))].sort());
    for (const link of links) {
      const card = content.locator('mat-card').filter({
        has: page.getByRole('heading', { name: link.title, exact: true })
      });
      await expect(card).toBeVisible();
      const image = card.locator('img');
      await expect(image).toHaveAttribute('src', `assets/seeding/links/${link.imageName}`);
      await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
        element.complete && element.naturalWidth > 0
      )).toBe(true);
    }
    expect(requests).toEqual([]);
  });
});