import { expect, test } from '../../src/demoqa/test';

const sampleHeading = 'This is a sample page';

test.describe('frames', () => {
  test('shows the large frame and the smaller frame at distinct sizes', async ({ frames }) => {
    await expect(frames.largeFrame).toBeVisible();
    await expect(frames.smallFrame).toBeVisible();

    await expect(frames.largeFrame).toHaveAttribute('width', '500px');
    await expect(frames.largeFrame).toHaveAttribute('height', '350px');
    await expect(frames.largeFrame).toHaveCSS('width', '500px');
    await expect(frames.largeFrame).toHaveCSS('height', '350px');

    await expect(frames.smallFrame).toHaveAttribute('width', '100px');
    await expect(frames.smallFrame).toHaveAttribute('height', '100px');
    await expect(frames.smallFrame).toHaveCSS('width', '100px');
    await expect(frames.smallFrame).toHaveCSS('height', '100px');
  });

  test('reads the sample heading inside both iframes', async ({ frames }) => {
    await expect(frames.largeHeading).toHaveText(sampleHeading);
    await expect(frames.smallHeading).toHaveText(sampleHeading);
  });
});
