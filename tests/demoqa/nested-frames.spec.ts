import { expect, test } from '../../src/demoqa/test';

const parentFrameText = 'Parent frame';
const childFrameText = 'Child Iframe';

test.describe('nested frames', () => {
  test('shows the parent frame at 500 by 350', async ({ nestedFrames }) => {
    await expect(nestedFrames.parentFrame).toBeVisible();
    await expect(nestedFrames.parentFrame).toHaveAttribute('width', '500px');
    await expect(nestedFrames.parentFrame).toHaveAttribute('height', '350px');
    await expect(nestedFrames.parentFrame).toHaveCSS('width', '500px');
    await expect(nestedFrames.parentFrame).toHaveCSS('height', '350px');
  });

  test('reads Parent frame from the parent frame body', async ({ nestedFrames }) => {
    await expect(nestedFrames.parentBody).toHaveText(parentFrameText);
  });

  test('reads Child Iframe from the nested child iframe', async ({ nestedFrames }) => {
    await expect(nestedFrames.childBody).toHaveText(childFrameText);
  });
});
