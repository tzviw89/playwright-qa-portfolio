import type { Locator, Page } from '@playwright/test';

/**
 * Widgets Progress Bar at /progress-bar. Start and Stop are one button.
 * The bar advances about once every 100ms, so a full run takes about ten
 * seconds. At 100% that button is removed and Reset is added. Reset
 * brings Start back at 0%.
 */
export class ProgressBarPage {
  readonly bar: Locator;
  readonly startStopButton: Locator;
  /** Mounted only when the bar reaches 100%. */
  readonly resetButton: Locator;

  constructor(private readonly page: Page) {
    this.bar = page.getByRole('progressbar');
    this.startStopButton = page.locator('#startStopButton');
    this.resetButton = page.locator('#resetButton');
  }

  async open(): Promise<void> {
    await this.page.goto('/progress-bar');
  }

  async start(): Promise<void> {
    await this.startStopButton.click();
  }

  async stop(): Promise<void> {
    await this.startStopButton.click();
  }

  async reset(): Promise<void> {
    await this.resetButton.click();
  }
}
