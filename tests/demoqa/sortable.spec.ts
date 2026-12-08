import { expect, test } from '../../src/demoqa/test';

const listOrder = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const gridOrder = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

test.describe('sortable', () => {
  test('starts with the list in order and the grid hidden', async ({ sortable }) => {
    await expect(sortable.tab('List')).toHaveAttribute('aria-selected', 'true');
    await expect(sortable.items('List')).toHaveText(listOrder);
    await expect(sortable.panel('List')).toBeVisible();

    await expect(sortable.tab('Grid')).toHaveAttribute('aria-selected', 'false');
    await expect(sortable.panel('Grid')).toBeHidden();
  });

  test('moves a list item down and then up', async ({ sortable }) => {
    await sortable.moveItem('List', 'One', 'Three');
    await expect(sortable.items('List')).toHaveText(['Two', 'Three', 'One', 'Four', 'Five', 'Six']);

    await sortable.moveItem('List', 'Six', 'Two');
    await expect(sortable.items('List')).toHaveText(['Six', 'Two', 'Three', 'One', 'Four', 'Five']);
  });

  test('moves a grid item across the row and then up', async ({ sortable }) => {
    await sortable.select('Grid');

    await expect(sortable.tab('Grid')).toHaveAttribute('aria-selected', 'true');
    await expect(sortable.panel('List')).toBeHidden();
    await expect(sortable.items('Grid')).toHaveText(gridOrder);

    await sortable.moveItem('Grid', 'One', 'Three');
    await expect(sortable.items('Grid')).toHaveText([
      'Two',
      'Three',
      'One',
      'Four',
      'Five',
      'Six',
      'Seven',
      'Eight',
      'Nine',
    ]);

    await sortable.moveItem('Grid', 'Nine', 'Four');
    await expect(sortable.items('Grid')).toHaveText([
      'Two',
      'Three',
      'One',
      'Nine',
      'Four',
      'Five',
      'Six',
      'Seven',
      'Eight',
    ]);
  });
});
