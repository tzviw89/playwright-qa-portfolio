import type { Locator, Page } from '@playwright/test';

/**
 * Elements Broken Links - Images at /broken.
 * The content images have no alt text and no id, so they stay on src.
 * The header logo is a third img and is not one of these. Valid Link
 * points at http://demoqa.com and Broken Link points at The Internet
 * 500 status page. Both stay in the same tab.
 */
export class BrokenLinksImagesPage {
  readonly validImage: Locator;
  readonly brokenImage: Locator;
  readonly validLink: Locator;
  readonly brokenLink: Locator;

  constructor(private readonly page: Page) {
    this.validImage = page.locator('img[src="/images/Toolsqa.jpg"]');
    this.brokenImage = page.locator('img[src="/images/Toolsqa_1.jpg"]');
    this.validLink = page.getByRole('link', { name: 'Click Here for Valid Link' });
    this.brokenLink = page.getByRole('link', { name: 'Click Here for Broken Link' });
  }

  async open(): Promise<void> {
    await this.page.goto('/broken');
  }
}
