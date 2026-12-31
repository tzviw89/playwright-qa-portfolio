import type { Locator, Page } from '@playwright/test';

/** /horizontal_slider. Arrow keys move the range in 0.5 steps; #range shows the value. */
export class HorizontalSliderPage {
  readonly slider: Locator;
  readonly range: Locator;

  constructor(private readonly page: Page) {
    this.slider = page.getByRole('slider');
    this.range = page.locator('#range');
  }

  async goto(): Promise<void> {
    await this.page.goto('/horizontal_slider');
  }

  async press(key: 'ArrowLeft' | 'ArrowRight' | 'Home' | 'End'): Promise<void> {
    await this.slider.focus();
    await this.slider.press(key);
  }
}
