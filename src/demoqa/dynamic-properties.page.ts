import type { Locator, Page } from '@playwright/test';

/**
 * Elements Dynamic Properties at /dynamic-properties.
 * The paragraph text is stable; its id is empty on first paint, then a
 * five-character random string. One five-second timer enables
 * #enableAfter, adds text-danger to #colorChange, and mounts
 * #visibleAfter. That last button is absent until the timer fires.
 */
export class DynamicPropertiesPage {
  /** The id is generated after mount, so this stays on the visible text. */
  readonly randomIdText: Locator;
  readonly enableAfterButton: Locator;
  readonly colorChangeButton: Locator;
  /** Absent until about five seconds after load. */
  readonly visibleAfterButton: Locator;

  constructor(private readonly page: Page) {
    this.randomIdText = page.getByText('This text has random Id', { exact: true });
    this.enableAfterButton = page.locator('#enableAfter');
    this.colorChangeButton = page.locator('#colorChange');
    this.visibleAfterButton = page.locator('#visibleAfter');
  }

  async open(): Promise<void> {
    await this.page.goto('/dynamic-properties');
  }
}
