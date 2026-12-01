import type { Locator, Page } from '@playwright/test';

/**
 * Widgets Tabs at /tabs. React-bootstrap Tabs with id "demo" names each
 * control `demo-tab-<key>` and each panel `demo-tabpane-<key>`. The key
 * is the title in lower case. Inactive panels stay mounted and are
 * hidden with display:none, so the panel locator is the id: a tabpanel
 * role would skip them.
 */
export class TabsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/tabs');
  }

  tab(name: string): Locator {
    return this.page.locator(`#demo-tab-${name.toLowerCase()}`);
  }

  /** The panel for that tab. Hidden while another tab is selected. */
  panel(name: string): Locator {
    return this.page.locator(`#demo-tabpane-${name.toLowerCase()}`);
  }

  async select(name: string): Promise<void> {
    await this.tab(name).click();
  }
}
