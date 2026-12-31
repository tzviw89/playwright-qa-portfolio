import { expect, test } from '@playwright/test';
import { HorizontalSliderPage } from '../../src/the-internet/horizontal-slider.page';

test.describe('horizontal slider', () => {
  test('starts at 0', async ({ page }) => {
    const slider = new HorizontalSliderPage(page);
    await slider.goto();

    await expect(slider.slider).toHaveValue('0');
    await expect(slider.range).toHaveText('0');
  });

  test('ArrowRight steps by 0.5 and the displayed value updates', async ({ page }) => {
    const slider = new HorizontalSliderPage(page);
    await slider.goto();

    await slider.press('ArrowRight');
    await expect(slider.slider).toHaveValue('0.5');
    await expect(slider.range).toHaveText('0.5');

    await slider.press('ArrowRight');
    await expect(slider.slider).toHaveValue('1');
    await expect(slider.range).toHaveText('1');

    await slider.press('ArrowLeft');
    await expect(slider.slider).toHaveValue('0.5');
    await expect(slider.range).toHaveText('0.5');
  });

  test('End goes to 5 and Home back to 0', async ({ page }) => {
    const slider = new HorizontalSliderPage(page);
    await slider.goto();

    await slider.press('End');
    await expect(slider.slider).toHaveValue('5');
    await expect(slider.range).toHaveText('5');

    await slider.press('Home');
    await expect(slider.slider).toHaveValue('0');
    await expect(slider.range).toHaveText('0');
  });
});
