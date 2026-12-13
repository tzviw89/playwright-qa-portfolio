import type { Locator, Page } from '@playwright/test';

/**
 * Interactions Resizable at /resizable. Both boxes start at 200x200.
 * The upper box stops at 150x150 and at 500x300. The lower box does not.
 * react-resizable applies the pointer delta on the southeast handle.
 * A drag that leaves the viewport does not apply that full delta, so
 * each drag stays on screen. The lower handle starts below a 720px
 * viewport. window.scrollTo does nothing on this page; a wheel event scrolls.
 */
export class ResizablePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/resizable');
    // The logo is 0x0 at load, then grows the header and shifts the boxes.
    await this.page.locator('header img').waitFor({ state: 'visible' });
    await this.constrained().waitFor();
  }

  /** Upper box. Its text states the 150x150 and 500x300 limits. */
  constrained(): Locator {
    return this.page.locator('#resizableBoxWithRestriction');
  }

  /** The area the upper box is kept inside. It is 500 by 300. */
  constraintArea(): Locator {
    return this.page.locator('.constraint-area');
  }

  /** Lower box. The page does not limit it. */
  unconstrained(): Locator {
    return this.page.locator('#resizable');
  }

  async resizeConstrained(deltaX: number, deltaY: number): Promise<void> {
    await this.drag(this.constrained(), deltaX, deltaY);
  }

  async resizeUnconstrained(deltaX: number, deltaY: number): Promise<void> {
    await this.revealUnconstrained(deltaY);
    await this.drag(this.unconstrained(), deltaX, deltaY);
  }

  /**
   * Wheel until the lower handle, and the end of this drag, sit below the
   * header and above the bottom edge.
   */
  private async revealUnconstrained(deltaY: number): Promise<void> {
    const viewport = this.page.viewportSize();
    if (!viewport) {
      throw new Error('Viewport is not set');
    }

    const handle = this.unconstrained().locator('.react-resizable-handle');
    const bounds = await handle.boundingBox();
    if (!bounds) {
      throw new Error('Resize handle is not visible');
    }

    const header = 112;
    const margin = 8;
    const y = bounds.y + bounds.height / 2;
    const maxY = viewport.height - margin;
    const endY = y + deltaY;
    if (y >= header && endY >= header && y <= maxY && endY <= maxY) {
      return;
    }

    const target = Math.min(
      maxY - Math.max(deltaY, 0),
      Math.max(header + Math.max(-deltaY, 0), 420),
    );
    await this.page.mouse.move(viewport.width / 2, viewport.height / 2);
    await this.page.mouse.wheel(0, y - target);
    await this.page.waitForFunction(
      ({ minY, limitY }) => {
        const el = document.querySelector('#resizable .react-resizable-handle');
        if (!el) {
          return false;
        }
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        return center >= minY && center <= limitY;
      },
      { minY: header, limitY: maxY - Math.max(deltaY, 0) },
    );
  }

  /** Drag the southeast handle by that many pixels. */
  private async drag(box: Locator, deltaX: number, deltaY: number): Promise<void> {
    const viewport = this.page.viewportSize();
    if (!viewport) {
      throw new Error('Viewport is not set');
    }

    const handle = box.locator('.react-resizable-handle');
    const bounds = await handle.boundingBox();
    if (!bounds) {
      throw new Error('Resize handle is not visible');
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
        `Resize drag from (${Math.round(x)}, ${Math.round(y)}) by (${deltaX}, ${deltaY}) leaves the viewport`,
      );
    }

    await this.page.mouse.move(x, y);
    await this.page.mouse.down();
    await this.page.mouse.move(endX, endY, { steps: 8 });
    await this.page.mouse.up();
  }
}
