import { expect, test } from '../../src/demoqa/test';

test.describe('dragabble', () => {
  test('starts on Simple at the origin with the other panels hidden', async ({ dragabble }) => {
    await expect(dragabble.tab('Simple')).toHaveAttribute('aria-selected', 'true');
    await expect(dragabble.dragMe()).toHaveText('Drag me');
    await expect(dragabble.dragMe()).toHaveCSS('left', '0px');
    await expect(dragabble.dragMe()).toHaveCSS('top', '0px');
    await expect(dragabble.panel('Simple')).toBeVisible();

    await expect(dragabble.tab('Axis Restricted')).toHaveAttribute('aria-selected', 'false');
    await expect(dragabble.panel('Axis Restricted')).toBeHidden();
    await expect(dragabble.tab('Container Restricted')).toHaveAttribute('aria-selected', 'false');
    await expect(dragabble.panel('Container Restricted')).toBeHidden();
    await expect(dragabble.tab('Cursor Style')).toHaveAttribute('aria-selected', 'false');
    await expect(dragabble.panel('Cursor Style')).toBeHidden();
  });

  test('moves Drag me by the pointer on both axes', async ({ dragabble }) => {
    await dragabble.moveDragMe(60, 35);
    await expect(dragabble.dragMe()).toHaveCSS('left', '60px');
    await expect(dragabble.dragMe()).toHaveCSS('top', '35px');

    await dragabble.moveDragMe(-20, 15);
    await expect(dragabble.dragMe()).toHaveCSS('left', '40px');
    await expect(dragabble.dragMe()).toHaveCSS('top', '50px');
  });

  test('keeps Only X on its row and Only Y in its column', async ({ dragabble }) => {
    await dragabble.select('Axis Restricted');

    await expect(dragabble.tab('Axis Restricted')).toHaveAttribute('aria-selected', 'true');
    await expect(dragabble.panel('Simple')).toBeHidden();
    await expect(dragabble.onlyX()).toHaveText('Only X');
    await expect(dragabble.onlyY()).toHaveText('Only Y');
    await expect(dragabble.onlyX()).toHaveCSS('left', '0px');
    await expect(dragabble.onlyX()).toHaveCSS('top', '0px');
    await expect(dragabble.onlyY()).toHaveCSS('left', '0px');
    await expect(dragabble.onlyY()).toHaveCSS('top', '0px');

    await dragabble.moveOnlyX(70, 40);
    await expect(dragabble.onlyX()).toHaveCSS('left', '70px');
    await expect(dragabble.onlyX()).toHaveCSS('top', '0px');

    await dragabble.moveOnlyY(55, 40);
    await expect(dragabble.onlyY()).toHaveCSS('left', '0px');
    await expect(dragabble.onlyY()).toHaveCSS('top', '40px');
  });

  test('stops the contained box at the container edges', async ({ dragabble }) => {
    await dragabble.select('Container Restricted');

    await expect(dragabble.tab('Container Restricted')).toHaveAttribute('aria-selected', 'true');
    await expect(dragabble.panel('Simple')).toBeHidden();
    await expect(dragabble.withinBox()).toHaveText("I'm contained within the box");
    await expect(dragabble.withinBox()).toHaveCSS('left', '0px');
    await expect(dragabble.withinBox()).toHaveCSS('top', '0px');

    await dragabble.moveWithinBox(40, 24);
    await expect(dragabble.withinBox()).toHaveCSS('left', '40px');
    await expect(dragabble.withinBox()).toHaveCSS('top', '24px');

    await dragabble.moveWithinBox(-80, -40);
    await expect(dragabble.withinBox()).toHaveCSS('left', '0px');
    await expect(dragabble.withinBox()).toHaveCSS('top', '0px');

    await dragabble.moveWithinBox(600, 200);
    await expect(dragabble.withinBox()).toHaveCSS('left', '488px');
    await expect(dragabble.withinBox()).toHaveCSS('top', '106px');
  });
});
