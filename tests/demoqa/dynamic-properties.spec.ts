import { expect, test } from '../../src/demoqa/test';

test.describe('dynamic properties', () => {
  test('shows the text whose id is generated after load', async ({ dynamicProperties }) => {
    await expect(dynamicProperties.randomIdText).toBeVisible();
    await expect(dynamicProperties.randomIdText).toHaveAttribute('id', /^[A-Za-z0-9]{5}$/);
  });

  test('enables Will enable 5 seconds after about five seconds', async ({ dynamicProperties }) => {
    await expect(dynamicProperties.enableAfterButton).toBeVisible();
    await expect(dynamicProperties.enableAfterButton).toHaveText('Will enable 5 seconds');
    await expect(dynamicProperties.enableAfterButton).toBeDisabled();

    await expect(dynamicProperties.enableAfterButton).toBeEnabled({ timeout: 10_000 });
  });

  test('adds the danger color to Color Change after about five seconds', async ({
    dynamicProperties,
  }) => {
    await expect(dynamicProperties.colorChangeButton).toBeVisible();
    await expect(dynamicProperties.colorChangeButton).toHaveText('Color Change');
    await expect(dynamicProperties.colorChangeButton).toHaveClass('mt-4 btn btn-primary');
    await expect(dynamicProperties.colorChangeButton).toHaveCSS('color', 'rgb(255, 255, 255)');

    await expect(dynamicProperties.colorChangeButton).toHaveClass('mt-4 text-danger btn btn-primary', {
      timeout: 10_000,
    });
    await expect(dynamicProperties.colorChangeButton).toHaveCSS('color', 'rgb(220, 53, 69)');
  });

  test('mounts Visible After 5 Seconds after about five seconds', async ({ dynamicProperties }) => {
    await expect(dynamicProperties.visibleAfterButton).toHaveCount(0);

    await expect(dynamicProperties.visibleAfterButton).toBeVisible({ timeout: 10_000 });
    await expect(dynamicProperties.visibleAfterButton).toHaveText('Visible After 5 Seconds');
    await expect(dynamicProperties.visibleAfterButton).toBeEnabled();
  });
});
