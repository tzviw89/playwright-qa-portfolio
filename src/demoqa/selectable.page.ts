import type { Locator, Page } from '@playwright/test';

/**
 * Interactions Selectable at /selectable. List and Grid keep separate
 * selections. A click toggles the item's `active` class. The items have
 * no aria-selected. An inactive panel stays mounted and is hidden.
 */
export class SelectablePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/selectable');
  }

  tab(name: 'List' | 'Grid'): Locator {
    return this.page.locator(`#demo-tab-${name.toLowerCase()}`);
  }

  /** The panel for that tab. Hidden while the other tab is selected. */
  panel(name: 'List' | 'Grid'): Locator {
    return this.page.locator(`#demo-tabpane-${name.toLowerCase()}`);
  }

  items(name: 'List' | 'Grid'): Locator {
    return this.panel(name).locator('.list-group-item');
  }

  /** Items carrying the `active` class. Empty until one is clicked. */
  selected(name: 'List' | 'Grid'): Locator {
    return this.panel(name).locator('.list-group-item.active');
  }

  item(name: 'List' | 'Grid', label: string): Locator {
    return this.panel(name).getByText(label, { exact: true });
  }

  async select(name: 'List' | 'Grid'): Promise<void> {
    await this.tab(name).click();
  }

  async toggle(name: 'List' | 'Grid', label: string): Promise<void> {
    await this.item(name, label).click();
  }
}
