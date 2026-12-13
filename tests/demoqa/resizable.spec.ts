import type { Locator } from '@playwright/test';
import { expect, test } from '../../src/demoqa/test';

async function expectSize(box: Locator, width: number, height: number): Promise<void> {
  await expect(box).toHaveCSS('width', `${width}px`);
  await expect(box).toHaveCSS('height', `${height}px`);
}

test.describe('resizable', () => {
  test('starts both boxes at 200x200', async ({ resizable }) => {
    await expect(resizable.constrained()).toHaveText(
      'Resizable box, starting at 200x200. Min size is 150x150, max is 500x300.',
    );
    await expectSize(resizable.constrained(), 200, 200);
    await expect(resizable.constraintArea()).toHaveCSS('width', '500px');
    await expect(resizable.constraintArea()).toHaveCSS('height', '300px');

    await expect(resizable.unconstrained()).toHaveText('Resizable');
    await expectSize(resizable.unconstrained(), 200, 200);
  });

  test('stops the upper box at 500x300 and at 150x150', async ({ resizable }) => {
    await resizable.resizeConstrained(60, 40);
    await expectSize(resizable.constrained(), 260, 240);

    await resizable.resizeConstrained(400, 200);
    await expectSize(resizable.constrained(), 500, 300);

    await resizable.resizeConstrained(-500, -250);
    await expectSize(resizable.constrained(), 150, 150);
  });

  test('lets the lower box pass 500x300 and 150x150', async ({ resizable }) => {
    await resizable.resizeUnconstrained(320, 120);
    await expectSize(resizable.unconstrained(), 520, 320);

    await resizable.resizeUnconstrained(-400, -190);
    await expectSize(resizable.unconstrained(), 120, 130);
  });
});
