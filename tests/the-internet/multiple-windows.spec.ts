import { expect, test } from '@playwright/test';
import { MultipleWindowsPage } from '../../src/the-internet/multiple-windows.page';

test.describe('multiple windows', () => {
  test('shows the heading and Click Here link', async ({ page }) => {
    const windows = new MultipleWindowsPage(page);
    await windows.open();

    await expect(page).toHaveURL(/\/windows$/);
    await expect(windows.heading).toBeVisible();
    await expect(windows.clickHereLink).toBeVisible();
  });

  test('Click Here opens a new tab and leaves the original page in place', async ({ page }) => {
    const windows = new MultipleWindowsPage(page);
    await windows.open();

    const newPage = await windows.openNewWindow();
    try {
      await expect(newPage).toHaveURL(/\/windows\/new$/);
      await expect(windows.newWindowHeading(newPage)).toBeVisible();

      await expect(page).toHaveURL(/\/windows$/);
      await expect(windows.heading).toBeVisible();
    } finally {
      await newPage.close();
    }
  });

  test('a second new tab also lands on New Window, and closing the tabs leaves the original page usable', async ({
    page,
  }) => {
    const windows = new MultipleWindowsPage(page);
    await windows.open();

    const firstNewPage = await windows.openNewWindow();
    const secondNewPage = await windows.openNewWindow();
    try {
      await expect(firstNewPage).toHaveURL(/\/windows\/new$/);
      await expect(windows.newWindowHeading(firstNewPage)).toBeVisible();
      await expect(secondNewPage).toHaveURL(/\/windows\/new$/);
      await expect(windows.newWindowHeading(secondNewPage)).toBeVisible();
    } finally {
      await firstNewPage.close();
      await secondNewPage.close();
    }

    await expect(page).toHaveURL(/\/windows$/);
    await expect(windows.heading).toBeVisible();
    await expect(windows.clickHereLink).toBeVisible();

    const reopenedPage = await windows.openNewWindow();
    try {
      await expect(reopenedPage).toHaveURL(/\/windows\/new$/);
      await expect(windows.newWindowHeading(reopenedPage)).toBeVisible();
      await expect(page).toHaveURL(/\/windows$/);
      await expect(windows.heading).toBeVisible();
    } finally {
      await reopenedPage.close();
    }
  });
});
