import type { Locator, Page } from '@playwright/test';

/**
 * Interactions Droppable at /droppable. Simple and Accept are separate
 * jQuery UI droppables. The library loads after the page and marks a box
 * `ui-draggable` once it can move. A mouse drag works here, unlike the
 * HTML5 list on Sortable. A drop on Simple sets the target to "Dropped!"
 * and adds `ui-state-highlight`. Accept only takes the Acceptable box.
 * Not Acceptable can be dragged onto the target and the text stays
 * "Drop here". The dropped box stays where the pointer lets go, so that
 * drag lands in the top band and leaves the center clear. Inactive panels
 * stay mounted and are hidden. The revert tab repeats id="droppable", so
 * targets stay inside their pane.
 */
export class DroppablePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/droppable');
    // The logo is 0x0 at load, then grows the header and shifts the boxes.
    await this.page.locator('header img').waitFor({ state: 'visible' });
    await this.page.locator('#simpleDropContainer #draggable.ui-draggable').waitFor();
    // Accept starts hidden, so wait for the class instead of visibility.
    await this.page.locator('#acceptable.ui-draggable').waitFor({ state: 'attached' });
  }

  tab(name: 'Simple' | 'Accept'): Locator {
    return this.page.locator(`#droppableExample-tab-${name.toLowerCase()}`);
  }

  /** The panel for that tab. Hidden while another tab is selected. */
  panel(name: 'Simple' | 'Accept'): Locator {
    return this.page.locator(`#droppableExample-tabpane-${name.toLowerCase()}`);
  }

  async select(name: 'Simple' | 'Accept'): Promise<void> {
    await this.tab(name).click();
  }

  /** The box the user drags on Simple. */
  dragMe(): Locator {
    return this.panel('Simple').locator('#draggable');
  }

  acceptable(): Locator {
    return this.panel('Accept').locator('#acceptable');
  }

  /** This box has no id. Accept's droppable ignores it. */
  notAcceptable(): Locator {
    return this.panel('Accept').getByText('Not Acceptable', { exact: true });
  }

  /** The drop target in that pane. Simple's id is repeated on the revert tab. */
  target(name: 'Simple' | 'Accept'): Locator {
    return name === 'Simple'
      ? this.panel('Simple').locator('#droppable')
      : this.panel('Accept').locator('.drop-box');
  }

  async dropDragMe(): Promise<void> {
    await this.dragMe().dragTo(this.target('Simple'));
  }

  async dropAcceptable(): Promise<void> {
    await this.acceptable().dragTo(this.target('Accept'));
  }

  /**
   * Drop Not Acceptable in the top band of the target. The box stays there,
   * and the center stays free so Acceptable can be dropped afterwards.
   */
  async dropNotAcceptable(): Promise<void> {
    const target = this.target('Accept');
    const box = await target.boundingBox();
    if (!box) {
      throw new Error('Accept drop target is not visible');
    }

    await this.notAcceptable().dragTo(target, {
      targetPosition: { x: box.width / 2, y: box.height * 0.2 },
    });
  }
}
