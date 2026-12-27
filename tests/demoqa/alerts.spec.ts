import { expect, test } from '../../src/demoqa/test';

const promptName = 'Avery';

test.describe('alerts', () => {
  test('starts with the four Click me buttons and no result text', async ({ alerts }) => {
    await expect(alerts.alertButton).toBeVisible();
    await expect(alerts.timerAlertButton).toBeVisible();
    await expect(alerts.confirmButton).toBeVisible();
    await expect(alerts.promptButton).toBeVisible();
    await expect(alerts.alertButton).toHaveText('Click me');
    await expect(alerts.timerAlertButton).toHaveText('Click me');
    await expect(alerts.confirmButton).toHaveText('Click me');
    await expect(alerts.promptButton).toHaveText('Click me');
    await expect(alerts.confirmResult).toHaveCount(0);
    await expect(alerts.promptResult).toHaveCount(0);
  });

  test('accepts the immediate alert', async ({ alerts, page }) => {
    const dialogPromise = page.waitForEvent('dialog');
    const clickPromise = alerts.alertButton.click();
    const dialog = await dialogPromise;

    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toBe('You clicked a button');
    await dialog.accept();
    await clickPromise;
  });

  test('waits for the alert that appears after five seconds', async ({ alerts, page }) => {
    const dialogPromise = page.waitForEvent('dialog', { timeout: 10_000 });
    const clickPromise = alerts.timerAlertButton.click();
    const dialog = await dialogPromise;

    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toBe('This alert appeared after 5 seconds');
    await dialog.accept();
    await clickPromise;
  });

  test('shows You selected Ok after accepting the confirm box', async ({ alerts, page }) => {
    const dialogPromise = page.waitForEvent('dialog');
    const clickPromise = alerts.confirmButton.click();
    const dialog = await dialogPromise;

    expect(dialog.type()).toBe('confirm');
    expect(dialog.message()).toBe('Do you confirm action?');
    await dialog.accept();
    await clickPromise;

    await expect(alerts.confirmResult).toHaveText('You selected Ok');
  });

  test('shows You selected Cancel after dismissing the confirm box', async ({ alerts, page }) => {
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('Do you confirm action?');
      await dialog.dismiss();
    });
    await alerts.confirmButton.click();

    await expect(alerts.confirmResult).toHaveText('You selected Cancel');
  });

  test('shows the name entered in the prompt box', async ({ alerts, page }) => {
    const dialogPromise = page.waitForEvent('dialog');
    const clickPromise = alerts.promptButton.click();
    const dialog = await dialogPromise;

    expect(dialog.type()).toBe('prompt');
    expect(dialog.message()).toBe('Please enter your name');
    await dialog.accept(promptName);
    await clickPromise;

    await expect(alerts.promptResult).toHaveText(`You entered ${promptName}`);
  });
});
