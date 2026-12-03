import { expect, test } from '../../src/demoqa/test';
import type { SliderPage } from '../../src/demoqa/slider.page';

async function expectValue(slider: SliderPage, value: string): Promise<void> {
  await expect(slider.range).toHaveValue(value);
  await expect(slider.range).toHaveAttribute('aria-valuenow', value);
  await expect(slider.value).toHaveValue(value);
}

test.describe('slider', () => {
  test('starts at 25', async ({ slider }) => {
    await expectValue(slider, '25');
    await expect(slider.range).toHaveAttribute('aria-valuemin', '0');
    await expect(slider.range).toHaveAttribute('aria-valuemax', '100');
  });

  test('updates the value box when the slider moves', async ({ slider }) => {
    await slider.setValue(64);
    await expectValue(slider, '64');

    await slider.setValue(8);
    await expectValue(slider, '8');
  });

  test('moves by one, by ten, and to either end from the keyboard', async ({ slider }) => {
    await slider.press('Home');
    await expectValue(slider, '0');

    await slider.press('ArrowRight');
    await expectValue(slider, '1');

    await slider.press('PageUp');
    await expectValue(slider, '11');

    await slider.press('End');
    await expectValue(slider, '100');

    await slider.press('ArrowLeft');
    await expectValue(slider, '99');

    await slider.press('PageDown');
    await expectValue(slider, '89');
  });
});
