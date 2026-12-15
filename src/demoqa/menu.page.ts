import type { Locator, Page } from '@playwright/test';

/**
 * Widgets Menu at /menu. The bar is #nav. A nested list stays
 * display:none until the pointer is over its parent item. Hovering
 * Main Item 2 shows that list, and a more specific rule keeps the
 * list inside it hidden until the pointer is over SUB SUB LIST.
 * Main Item 1 and Main Item 3 have no nested list.
 */
const subSubListLabel = 'SUB SUB LIST »';

export class MenuPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/menu');
    // The logo is 0x0 at load, then grows the header and shifts the bar.
    await this.page.locator('header img').waitFor({ state: 'visible' });
  }

  mainItem(name: 'Main Item 1' | 'Main Item 2' | 'Main Item 3'): Locator {
    return this.page.locator('#nav > li > a').getByText(name, { exact: true });
  }

  /** The list under Main Item 2. Hidden until that item is hovered. */
  subMenu(): Locator {
    return this.page.locator('#nav > li > ul');
  }

  /** Direct entries in that list: two Sub Item links, then SUB SUB LIST. */
  subItems(): Locator {
    return this.page.locator('#nav > li > ul > li > a');
  }

  subSubList(): Locator {
    return this.subItems().getByText(subSubListLabel, { exact: true });
  }

  /** The list under SUB SUB LIST. Hidden until that item is hovered. */
  subSubMenu(): Locator {
    return this.page.locator('#nav > li > ul > li > ul');
  }

  subSubItems(): Locator {
    return this.page.locator('#nav > li > ul > li > ul > li > a');
  }

  async hover(name: 'Main Item 1' | 'Main Item 2' | 'Main Item 3'): Promise<void> {
    await this.mainItem(name).hover();
  }

  async hoverSubSubList(): Promise<void> {
    await this.subSubList().hover();
  }
}
