import { expect, test } from '../../src/demoqa/test';

const listItems = [
  'Cras justo odio',
  'Dapibus ac facilisis in',
  'Morbi leo risus',
  'Porta ac consectetur ac',
];

const gridItems = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

test.describe('selectable', () => {
  test('starts with the list unselected and the grid hidden', async ({ selectable }) => {
    await expect(selectable.tab('List')).toHaveAttribute('aria-selected', 'true');
    await expect(selectable.items('List')).toHaveText(listItems);
    await expect(selectable.selected('List')).toHaveCount(0);
    await expect(selectable.panel('List')).toBeVisible();

    await expect(selectable.tab('Grid')).toHaveAttribute('aria-selected', 'false');
    await expect(selectable.panel('Grid')).toBeHidden();
  });

  test('selects a list item, clears it, and keeps a second item selected', async ({ selectable }) => {
    await selectable.toggle('List', 'Cras justo odio');
    await expect(selectable.selected('List')).toHaveText(['Cras justo odio']);

    await selectable.toggle('List', 'Cras justo odio');
    await expect(selectable.selected('List')).toHaveCount(0);

    await selectable.toggle('List', 'Cras justo odio');
    await selectable.toggle('List', 'Morbi leo risus');
    await expect(selectable.selected('List')).toHaveText(['Cras justo odio', 'Morbi leo risus']);
  });

  test('selects and clears grid items while the list is hidden', async ({ selectable }) => {
    await selectable.select('Grid');

    await expect(selectable.tab('Grid')).toHaveAttribute('aria-selected', 'true');
    await expect(selectable.panel('List')).toBeHidden();
    await expect(selectable.items('Grid')).toHaveText(gridItems);
    await expect(selectable.selected('Grid')).toHaveCount(0);

    await selectable.toggle('Grid', 'One');
    await expect(selectable.selected('Grid')).toHaveText(['One']);

    await selectable.toggle('Grid', 'One');
    await expect(selectable.selected('Grid')).toHaveCount(0);

    await selectable.toggle('Grid', 'Two');
    await selectable.toggle('Grid', 'Five');
    await expect(selectable.selected('Grid')).toHaveText(['Two', 'Five']);
  });
});
