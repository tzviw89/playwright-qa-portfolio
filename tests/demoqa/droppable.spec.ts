import { expect, test } from '../../src/demoqa/test';

test.describe('droppable', () => {
  test('starts on Simple with Drop Here and the Accept panel hidden', async ({ droppable }) => {
    await expect(droppable.tab('Simple')).toHaveAttribute('aria-selected', 'true');
    await expect(droppable.dragMe()).toHaveText('Drag Me');
    await expect(droppable.target('Simple')).toHaveText('Drop Here');
    await expect(droppable.panel('Simple')).toBeVisible();

    await expect(droppable.tab('Accept')).toHaveAttribute('aria-selected', 'false');
    await expect(droppable.panel('Accept')).toBeHidden();
  });

  test('drops Drag Me and the target reads Dropped!', async ({ droppable }) => {
    await droppable.dropDragMe();

    await expect(droppable.target('Simple')).toHaveText('Dropped!');
    await expect(droppable.target('Simple')).toHaveClass(/ui-state-highlight/);
  });

  test('ignores Not Acceptable and then accepts Acceptable', async ({ droppable }) => {
    await droppable.select('Accept');

    await expect(droppable.tab('Accept')).toHaveAttribute('aria-selected', 'true');
    await expect(droppable.panel('Simple')).toBeHidden();
    await expect(droppable.acceptable()).toHaveText('Acceptable');
    await expect(droppable.notAcceptable()).toHaveText('Not Acceptable');
    await expect(droppable.target('Accept')).toHaveText('Drop here');

    await droppable.dropNotAcceptable();
    await expect(droppable.target('Accept')).toHaveText('Drop here');
    await expect(droppable.target('Accept')).not.toHaveClass(/ui-state-highlight/);

    await droppable.dropAcceptable();
    await expect(droppable.target('Accept')).toHaveText('Dropped!');
    await expect(droppable.target('Accept')).toHaveClass(/ui-state-highlight/);
  });
});
