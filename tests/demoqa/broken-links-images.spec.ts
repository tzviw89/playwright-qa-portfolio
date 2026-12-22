import type { Locator } from '@playwright/test';
import { expect, test } from '../../src/demoqa/test';

const homeUrl = 'https://demoqa.com/';
const brokenLinkUrl = 'http://the-internet.herokuapp.com/status_codes/500';

async function loadedNaturalWidth(image: Locator): Promise<number> {
  await expect
    .poll(() => image.evaluate((element) => (element as HTMLImageElement).complete))
    .toBe(true);
  return image.evaluate((element) => (element as HTMLImageElement).naturalWidth);
}

test.describe('broken links images', () => {
  test('does not load the valid image or the broken image', async ({ brokenLinksImages }) => {
    await expect(brokenLinksImages.validImage).toBeVisible();
    await expect(brokenLinksImages.brokenImage).toBeVisible();

    // Both srcs currently return the DemoQA HTML shell, so neither image decodes.
    expect(await loadedNaturalWidth(brokenLinksImages.validImage)).toBe(0);
    expect(await loadedNaturalWidth(brokenLinksImages.brokenImage)).toBe(0);
  });

  test('opens the DemoQA home page from the valid link', async ({ brokenLinksImages, page }) => {
    await brokenLinksImages.validLink.click();
    await expect(page).toHaveURL(homeUrl);
  });

  test('lands on the 500 status page from the broken link', async ({ brokenLinksImages, page }) => {
    await brokenLinksImages.brokenLink.click();
    await expect(page).toHaveURL(brokenLinkUrl);
    await expect(page.getByText('This page returned a 500 status code.')).toBeVisible();
  });
});
