import type { Locator, Page } from '@playwright/test';

/**
 * Burger menu on signed-in Swag Labs pages. All Items, Logout, and Reset App
 * State are anchors with role=button. About is a real link to saucelabs.com.
 */
export class MenuPage {
  readonly openButton: Locator;
  readonly closeButton: Locator;
  readonly panel: Locator;
  readonly allItems: Locator;
  readonly about: Locator;
  readonly logout: Locator;
  readonly resetAppState: Locator;

  constructor(page: Page) {
    this.openButton = page.getByRole('button', { name: 'Open Menu' });
    this.closeButton = page.getByRole('button', { name: 'Close Menu' });
    this.panel = page.getByRole('navigation');
    this.allItems = page.getByRole('button', { name: 'All Items' });
    this.about = page.getByRole('link', { name: 'About' });
    this.logout = page.getByRole('button', { name: 'Logout' });
    this.resetAppState = page.getByRole('button', { name: 'Reset App State' });
  }

  async open(): Promise<void> {
    await this.openButton.click();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
