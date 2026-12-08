import type { Locator, Page } from '@playwright/test';

/**
 * Interactions Sortable at /sortable. List and Grid keep separate orders.
 * react-dnd's HTML5 backend reorders when a drag crosses another item, and
 * it applies that hover on the next animation frame. The list ignores a
 * drag that has not crossed the item's midpoint. A mouse drag does not
 * start this HTML5 drag, so moveItem dispatches DragEvents.
 */
export class SortablePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/sortable');
    // The logo is 0x0 at load, then grows the header and shifts the list.
    // Positions are read after that, or a drag can miss the midpoint.
    await this.page.locator('header img').waitFor({ state: 'visible' });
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

  async select(name: 'List' | 'Grid'): Promise<void> {
    await this.tab(name).click();
  }

  /** Drag that item onto the target. The target's place is the new index. */
  async moveItem(name: 'List' | 'Grid', sourceName: string, targetName: string): Promise<void> {
    const pane = name.toLowerCase();
    await this.panel(name).getByText(sourceName, { exact: true }).waitFor({ state: 'visible' });

    await this.page.evaluate(
      async ({ pane, sourceName, targetName }) => {
        const root = document.querySelector(`#demo-tabpane-${pane}`);
        if (!root) {
          throw new Error(`Missing sortable pane ${pane}`);
        }

        const items = [...root.querySelectorAll<HTMLElement>('.list-group-item')];
        const label = (item: HTMLElement) => item.textContent?.trim() ?? '';
        const source = items.find((item) => label(item) === sourceName);
        const target = items.find((item) => label(item) === targetName);
        if (!source || !target) {
          throw new Error(`Missing sortable item ${sourceName} or ${targetName}`);
        }

        const sourceRect = source.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const movingDown = sourceRect.top < targetRect.top;
        const x = targetRect.left + targetRect.width / 2;
        const y = movingDown ? targetRect.bottom - 4 : targetRect.top + 4;
        const data = new DataTransfer();
        const fire = (element: HTMLElement, type: string, clientX: number, clientY: number) => {
          element.dispatchEvent(
            new DragEvent(type, {
              bubbles: true,
              cancelable: true,
              clientX,
              clientY,
              dataTransfer: data,
            }),
          );
        };

        fire(source, 'dragstart', sourceRect.left + 12, sourceRect.top + sourceRect.height / 2);
        fire(target, 'dragenter', x, y);
        fire(target, 'dragover', x, y);
        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => resolve());
        });
        fire(target, 'drop', x, y);
        fire(source, 'dragend', x, y);
      },
      { pane, sourceName, targetName },
    );
  }
}
