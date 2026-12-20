import { products } from '../../src/saucedemo/catalog';
import { expect, test } from '../../src/saucedemo/test';

test.describe('menu', { tag: '@mobile' }, () => {
  test('starts closed', async ({ shop }) => {
    await expect(shop.menu.openButton).toBeVisible();
    await expect(shop.menu.closeButton).toBeHidden();
    await expect(shop.menu.panel).toBeHidden();
    await expect(shop.menu.allItems).toBeHidden();
    await expect(shop.menu.about).toBeHidden();
    await expect(shop.menu.logout).toBeHidden();
    await expect(shop.menu.resetAppState).toBeHidden();
  });

  test('opens to All Items, About, Logout, and Reset App State, then closes', async ({ shop }) => {
    await shop.menu.open();

    await expect(shop.menu.panel).toBeVisible();
    await expect(shop.menu.allItems).toBeVisible();
    await expect(shop.menu.about).toBeVisible();
    await expect(shop.menu.logout).toBeVisible();
    await expect(shop.menu.resetAppState).toBeVisible();
    await expect(shop.menu.closeButton).toBeVisible();

    await shop.menu.close();

    await expect(shop.menu.panel).toBeHidden();
    await expect(shop.menu.allItems).toBeHidden();
    await expect(shop.menu.about).toBeHidden();
    await expect(shop.menu.logout).toBeHidden();
    await expect(shop.menu.resetAppState).toBeHidden();
    await expect(shop.menu.closeButton).toBeHidden();
  });

  test('All Items returns from the cart to the inventory', async ({ shop, page }) => {
    await shop.inventory.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);

    await shop.menu.open();
    await shop.menu.allItems.click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(shop.inventory.title).toHaveText('Products');
  });

  test('All Items returns from a product page to the inventory', async ({ shop, page }) => {
    await shop.inventory.openItem(products.backpack.name);
    await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);

    await shop.menu.open();
    await shop.menu.allItems.click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(shop.inventory.title).toHaveText('Products');
    await expect(shop.inventory.itemNames).toHaveCount(6);
  });

  test('Reset App State clears the cart badge', async ({ shop }) => {
    await shop.inventory.add(products.backpack.name);
    await expect(shop.inventory.cartBadge).toHaveText('1');

    await shop.menu.open();
    await shop.menu.resetAppState.click();
    await shop.menu.close();

    await expect(shop.inventory.cartBadge).toHaveCount(0);
  });
});
