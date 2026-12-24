import type { Locator, Page } from '@playwright/test';

/** /windows. Click Here opens /windows/new in a new tab. */
export class MultipleWindowsPage {
  readonly heading: Locator;
  readonly clickHereLink: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Opening a new window' });
    this.clickHereLink = page.getByRole('link', { name: 'Click Here' });
  }

  newWindowHeading(newPage: Page): Locator {
    return newPage.getByRole('heading', { name: 'New Window' });
  }

  async open(): Promise<void> {
    await this.page.goto('/windows');
  }

  async openNewWindow(): Promise<Page> {
    const newPagePromise = this.page.context().waitForEvent('page');
    const clickPromise = this.clickHereLink.click();
    const newPage = await newPagePromise;
    await clickPromise;
    await newPage.waitForLoadState();
    return newPage;
  }
}
