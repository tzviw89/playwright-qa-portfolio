import { expect, test } from '@playwright/test';
import { ContextMenuPage } from '../../src/the-internet/context-menu.page';

test.describe('context menu', () => {
  test('right-clicking the hot spot opens a JS alert', async ({ page }) => {
    const contextMenu = new ContextMenuPage(page);
    await contextMenu.open();

    const dialogPromise = page.waitForEvent('dialog');
    const clickPromise = contextMenu.rightClick();
    const dialog = await dialogPromise;

    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toBe('You selected a context menu');
    await dialog.accept();
    await clickPromise;
  });

  test('a left click on the hot spot does not open a dialog', async ({ page }) => {
    const contextMenu = new ContextMenuPage(page);
    await contextMenu.open();

    let dialogFired = false;
    page.on('dialog', async (dialog) => {
      dialogFired = true;
      await dialog.dismiss();
    });

    await contextMenu.hotSpot.click();

    await expect(contextMenu.heading).toBeVisible();
    expect(dialogFired).toBe(false);
  });
});
