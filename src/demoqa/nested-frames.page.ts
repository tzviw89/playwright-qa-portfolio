import type { Locator, Page } from '@playwright/test';

/**
 * Alerts, Frame & Windows Nested Frames at /nestedframes.
 * #frame1 is 500px by 350px and loads /sampleiframe.html.
 * The parent body text is "Parent frame". The child iframe has no id
 * and uses srcdoc with a paragraph "Child Iframe". Both texts live
 * inside frames, so they are reached with frameLocator chaining.
 */
export class NestedFramesPage {
  readonly parentFrame: Locator;
  readonly parentBody: Locator;
  readonly childBody: Locator;

  constructor(private readonly page: Page) {
    this.parentFrame = page.locator('#frame1');
    this.parentBody = page.frameLocator('#frame1').locator('body');
    this.childBody = page.frameLocator('#frame1').frameLocator('iframe').locator('body');
  }

  async open(): Promise<void> {
    await this.page.goto('/nestedframes');
  }
}
