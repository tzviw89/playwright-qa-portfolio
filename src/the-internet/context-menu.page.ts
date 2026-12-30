import type { Locator, Page } from '@playwright/test';

/** /context_menu. Right-clicking the dashed box opens a JS alert. */
export class ContextMenuPage {
  readonly heading: Locator;
  readonly hotSpot: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Context Menu' });
    this.hotSpot = page.locator('#hot-spot');
  }

  async open(): Promise<void> {
    await this.page.goto('/context_menu');
  }

  async rightClick(): Promise<void> {
    await this.hotSpot.click({ button: 'right' });
  }
}
