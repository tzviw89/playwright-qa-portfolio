import type { Locator, Page } from '@playwright/test';

/**
 * Widgets Slider at /slider. The range input and the value box show the
 * same number. The box only mirrors the range; typing in it does not
 * move the slider. Arrow keys step by 1, Page Up and Page Down step by
 * 10, and Home and End jump to the ends of the 0–100 range.
 */
export class SliderPage {
  readonly range: Locator;
  readonly value: Locator;

  constructor(private readonly page: Page) {
    this.range = page.locator('#slider');
    this.value = page.locator('#sliderValue');
  }

  async open(): Promise<void> {
    await this.page.goto('/slider');
  }

  async setValue(value: number): Promise<void> {
    await this.range.fill(String(value));
  }

  async press(
    key: 'ArrowLeft' | 'ArrowRight' | 'PageUp' | 'PageDown' | 'Home' | 'End',
  ): Promise<void> {
    await this.range.press(key);
  }
}
