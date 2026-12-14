import type { Locator, Page } from '@playwright/test';

/**
 * Interactions Dragabble at /dragabble. The page is spelled that way.
 * Simple, Axis Restricted, and Container Restricted are separate jQuery UI
 * draggables. The library loads after the page and marks a box
 * `ui-draggable` once it can move. A mouse drag sets `left` and `top` by
 * the pointer delta. Only X keeps its top, and Only Y keeps its left.
 * The box in #containmentWrapper cannot leave that wrapper. The top stops
 * at 0. The bottom stops at 106px: the wrapper is 200px tall, and the box
 * is 60px inside the wrapper's padding and border, plus the box's bottom
 * margin. The right edge is that wrapper's content width, 488px in the
 * desktop project's 1280px viewport. Inactive panels stay mounted and are
 * hidden.
 */
const tabId = {
  Simple: 'simple',
  'Axis Restricted': 'axisRestriction',
  'Container Restricted': 'containerRestriction',
  'Cursor Style': 'cursorStyle',
} as const;

type TabName = keyof typeof tabId;

export class DragabblePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/dragabble');
    // The logo is 0x0 at load, then grows the header and shifts the boxes.
    await this.page.locator('header img').waitFor({ state: 'visible' });
    await this.page.locator('#dragBox.ui-draggable').waitFor();
    // The other boxes start hidden, so wait for the class instead of visibility.
    await this.page.locator('#restrictedX.ui-draggable').waitFor({ state: 'attached' });
    await this.page.locator('#containmentWrapper .draggable.ui-draggable').waitFor({ state: 'attached' });
  }

  tab(name: TabName): Locator {
    return this.page.locator(`#draggableExample-tab-${tabId[name]}`);
  }

  /** The panel for that tab. Hidden while another tab is selected. */
  panel(name: TabName): Locator {
    return this.page.locator(`#draggableExample-tabpane-${tabId[name]}`);
  }

  async select(name: TabName): Promise<void> {
    await this.tab(name).click();
  }

  /** The box on Simple. */
  dragMe(): Locator {
    return this.panel('Simple').locator('#dragBox');
  }

  onlyX(): Locator {
    return this.panel('Axis Restricted').locator('#restrictedX');
  }

  onlyY(): Locator {
    return this.panel('Axis Restricted').locator('#restrictedY');
  }

  /** The box that cannot leave #containmentWrapper. */
  withinBox(): Locator {
    return this.panel('Container Restricted').locator('#containmentWrapper .draggable');
  }

  async moveDragMe(deltaX: number, deltaY: number): Promise<void> {
    await this.drag(this.dragMe(), deltaX, deltaY);
  }

  async moveOnlyX(deltaX: number, deltaY: number): Promise<void> {
    await this.drag(this.onlyX(), deltaX, deltaY);
  }

  async moveOnlyY(deltaX: number, deltaY: number): Promise<void> {
    await this.drag(this.onlyY(), deltaX, deltaY);
  }

  async moveWithinBox(deltaX: number, deltaY: number): Promise<void> {
    await this.drag(this.withinBox(), deltaX, deltaY);
  }

  /**
   * Drag the center of the box by that many pixels. The pointer has to
   * stay inside the viewport or the browser drops the rest of the move.
   */
  private async drag(box: Locator, deltaX: number, deltaY: number): Promise<void> {
    const viewport = this.page.viewportSize();
    if (!viewport) {
      throw new Error('Viewport is not set');
    }

    const bounds = await box.boundingBox();
    if (!bounds) {
      throw new Error('Drag box is not visible');
    }

    const x = bounds.x + bounds.width / 2;
    const y = bounds.y + bounds.height / 2;
    const endX = x + deltaX;
    const endY = y + deltaY;
    if (
      y < 112 ||
      endY < 112 ||
      x < 0 ||
      endX < 0 ||
      endX > viewport.width ||
      y > viewport.height - 8 ||
      endY > viewport.height - 8
    ) {
      throw new Error(
        `Drag from (${Math.round(x)}, ${Math.round(y)}) by (${deltaX}, ${deltaY}) leaves the viewport`,
      );
    }

    await this.page.mouse.move(x, y);
    await this.page.mouse.down();
    await this.page.mouse.move(endX, endY, { steps: 8 });
    await this.page.mouse.up();
  }
}
