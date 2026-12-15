import { expect, test } from '../../src/demoqa/test';

test.describe('menu', () => {
  test('shows the top items and hides both nested lists', async ({ menu }) => {
    await expect(menu.mainItem('Main Item 1')).toBeVisible();
    await expect(menu.mainItem('Main Item 2')).toBeVisible();
    await expect(menu.mainItem('Main Item 3')).toBeVisible();
    await expect(menu.subMenu()).toBeHidden();
    await expect(menu.subSubMenu()).toBeHidden();
  });

  test('opens the lists under Main Item 2 and hides them when the pointer leaves', async ({ menu }) => {
    await menu.hover('Main Item 3');
    await expect(menu.subMenu()).toBeHidden();

    await menu.hover('Main Item 2');
    await expect(menu.subMenu()).toBeVisible();
    await expect(menu.subItems()).toHaveText(['Sub Item', 'Sub Item', 'SUB SUB LIST »']);
    await expect(menu.subSubMenu()).toBeHidden();

    await menu.hoverSubSubList();
    await expect(menu.subSubMenu()).toBeVisible();
    await expect(menu.subSubItems()).toHaveText(['Sub Sub Item 1', 'Sub Sub Item 2']);
    await expect(menu.subMenu()).toBeVisible();

    await menu.hover('Main Item 1');
    await expect(menu.subMenu()).toBeHidden();
    await expect(menu.subSubMenu()).toBeHidden();
  });
});
