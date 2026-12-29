import { expect, test } from '../../src/demoqa/test';

const sampleHeading = 'This is a sample page';
const sampleUrl = /\/sample$/;
const windowMessage =
  'Knowledge increases by sharing but not by saving. Please share this website with your friends and in your organization.';

test.describe('browser windows', () => {
  test('New Tab opens the sample page', async ({ browserWindows, context }) => {
    const pagePromise = context.waitForEvent('page');
    await browserWindows.tabButton.click();
    const opened = await pagePromise;
    try {
      await expect(opened).toHaveURL(sampleUrl);
      await expect(browserWindows.sampleHeading(opened)).toHaveText(sampleHeading);
    } finally {
      await opened.close();
    }
  });

  test('New Window opens a popup with the sample page', async ({ browserWindows, page }) => {
    const popupPromise = page.waitForEvent('popup');
    await browserWindows.windowButton.click();
    const opened = await popupPromise;
    try {
      await expect(opened).toHaveURL(sampleUrl);
      await expect(browserWindows.sampleHeading(opened)).toHaveText(sampleHeading);
    } finally {
      await opened.close();
    }
  });

  test('New Window Message opens a popup with the share text', async ({
    browserWindows,
    context,
  }) => {
    const pagePromise = context.waitForEvent('page');
    await browserWindows.messageWindowButton.click();
    const opened = await pagePromise;
    try {
      await expect(opened.locator('body')).toHaveText(windowMessage);
    } finally {
      await opened.close();
    }
  });
});
