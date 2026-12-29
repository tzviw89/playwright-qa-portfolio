import type { Locator, Page } from '@playwright/test';

/**
 * Alerts, Frame & Windows Browser Windows at /browser-windows.
 * New Tab and New Window both open /sample, which has #sampleHeading
 * "This is a sample page". New Window Message opens about:blank and
 * writes a share sentence into the popup body.
 */
export class BrowserWindowsPage {
  readonly tabButton: Locator;
  readonly windowButton: Locator;
  readonly messageWindowButton: Locator;

  constructor(private readonly page: Page) {
    this.tabButton = page.locator('#tabButton');
    this.windowButton = page.locator('#windowButton');
    this.messageWindowButton = page.locator('#messageWindowButton');
  }

  sampleHeading(opened: Page): Locator {
    return opened.locator('#sampleHeading');
  }

  async open(): Promise<void> {
    await this.page.goto('/browser-windows');
  }
}
