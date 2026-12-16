import { expect, test } from '../../src/demoqa/test';

const smallModalBody = 'This is a small modal. It has very less content';

const largeModalBody =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";

test.describe('modal dialogs', () => {
  test('starts with neither modal open', async ({ modalDialogs }) => {
    await expect(modalDialogs.smallModalButton).toBeVisible();
    await expect(modalDialogs.largeModalButton).toBeVisible();
    await expect(modalDialogs.dialog).toBeHidden();
  });

  test('shows the small modal and closes it from Close and from the X', async ({ modalDialogs }) => {
    await modalDialogs.showSmall();
    await expect(modalDialogs.smallTitle).toHaveText('Small Modal');
    await expect(modalDialogs.body).toHaveText(smallModalBody);

    await modalDialogs.closeSmall();
    await expect(modalDialogs.dialog).toBeHidden();
    await expect(modalDialogs.smallModalButton).toBeVisible();
    await expect(modalDialogs.largeModalButton).toBeVisible();

    await modalDialogs.showSmall();
    await expect(modalDialogs.smallTitle).toHaveText('Small Modal');
    await modalDialogs.closeWithX();
    await expect(modalDialogs.dialog).toBeHidden();
    await expect(modalDialogs.smallModalButton).toBeVisible();
    await expect(modalDialogs.largeModalButton).toBeVisible();
  });

  test('shows the large modal and closes it', async ({ modalDialogs }) => {
    await modalDialogs.showLarge();
    await expect(modalDialogs.largeTitle).toHaveText('Large Modal');
    await expect(modalDialogs.body).toHaveText(largeModalBody);

    await modalDialogs.closeLarge();
    await expect(modalDialogs.dialog).toBeHidden();
    await expect(modalDialogs.smallModalButton).toBeVisible();
    await expect(modalDialogs.largeModalButton).toBeVisible();
  });
});
