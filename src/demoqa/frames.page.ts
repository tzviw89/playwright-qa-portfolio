import type { Locator, Page } from '@playwright/test';

/**
 * Alerts, Frame & Windows Frames at /frames.
 * #frame1 is 500px by 350px. #frame2 is 100px by 100px.
 * Both load /sample.html, which has #sampleHeading "This is a sample page".
 * The heading lives inside the iframe, so it is reached with frameLocator.
 */
export class FramesPage {
  readonly largeFrame: Locator;
  readonly smallFrame: Locator;
  readonly largeHeading: Locator;
  readonly smallHeading: Locator;

  constructor(private readonly page: Page) {
    this.largeFrame = page.locator('#frame1');
    this.smallFrame = page.locator('#frame2');
    this.largeHeading = page.frameLocator('#frame1').locator('#sampleHeading');
    this.smallHeading = page.frameLocator('#frame2').locator('#sampleHeading');
  }

  async open(): Promise<void> {
    await this.page.goto('/frames');
  }
}
