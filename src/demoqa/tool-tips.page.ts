import type { Locator, Page } from '@playwright/test';

/**
 * Widgets Tool Tips at /tool-tips. React-bootstrap OverlayTrigger shows
 * each tip 250ms after the pointer rests on its target and removes it
 * after the pointer leaves. The tip ids are stable. The Contrary and
 * 1.10.32 links have no id, so they are matched by name.
 */
export class ToolTipsPage {
  readonly button: Locator;
  readonly textField: Locator;
  readonly contraryLink: Locator;
  readonly sectionLink: Locator;

  constructor(private readonly page: Page) {
    this.button = page.locator('#toolTipButton');
    this.textField = page.locator('#toolTipTextField');
    this.contraryLink = page.getByRole('link', { name: 'Contrary', exact: true });
    this.sectionLink = page.getByRole('link', { name: '1.10.32', exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto('/tool-tips');
    // The logo is 0x0 at load, then grows the header and moves these
    // targets. A hover from before that shift ends before the tip's
    // 250ms show delay, so the tip never appears.
    await this.page.locator('header img').waitFor({ state: 'visible' });
  }

  /** The tip for that target. Absent until the pointer has rested on it. */
  tip(name: 'button' | 'textField' | 'contrary' | 'section'): Locator {
    const id = {
      button: 'buttonToolTip',
      textField: 'textFieldToolTip',
      contrary: 'contraryTexToolTip',
      section: 'sectionToolTip',
    }[name];
    return this.page.locator(`#${id}`);
  }
}
