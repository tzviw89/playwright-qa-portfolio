import { expect, test } from '@playwright/test';
import {
  sortableTableIds,
  SortableTablesPage,
} from '../../src/the-internet/sortable-tables.page';

const defaultLastNames = ['Smith', 'Bach', 'Doe', 'Conway'];

test.describe('sortable tables', () => {
  for (const tableId of sortableTableIds) {
    test(`${tableId} sorts by Last Name ascending, then descending`, async ({ page }) => {
      const tables = new SortableTablesPage(page);
      await tables.open();

      await expect(tables.heading).toBeVisible();
      await expect(tables.columnCells(tableId, 'Last Name')).toHaveText(defaultLastNames);

      await tables.sortBy(tableId, 'Last Name');
      await expect(tables.columnCells(tableId, 'Last Name')).toHaveText([
        'Bach',
        'Conway',
        'Doe',
        'Smith',
      ]);
      await expect(tables.columnCells(tableId, 'First Name')).toHaveText([
        'Frank',
        'Tim',
        'Jason',
        'John',
      ]);
      await expect(tables.header(tableId, 'Last Name')).toHaveClass(/headerSortDown/);

      await tables.sortBy(tableId, 'Last Name');
      await expect(tables.columnCells(tableId, 'Last Name')).toHaveText([
        'Smith',
        'Doe',
        'Conway',
        'Bach',
      ]);
      await expect(tables.columnCells(tableId, 'First Name')).toHaveText([
        'John',
        'Jason',
        'Tim',
        'Frank',
      ]);
      await expect(tables.header(tableId, 'Last Name')).toHaveClass(/headerSortUp/);
    });

    test(`${tableId} sorts Due as dollar amounts, both ways`, async ({ page }) => {
      const tables = new SortableTablesPage(page);
      await tables.open();

      await tables.sortBy(tableId, 'Due');
      await expect(tables.columnCells(tableId, 'Due')).toHaveText([
        '$50.00',
        '$50.00',
        '$51.00',
        '$100.00',
      ]);
      await expect(tables.columnCells(tableId, 'Last Name')).toHaveText([
        'Smith',
        'Conway',
        'Bach',
        'Doe',
      ]);

      await tables.sortBy(tableId, 'Due');
      await expect(tables.columnCells(tableId, 'Due')).toHaveText([
        '$100.00',
        '$51.00',
        '$50.00',
        '$50.00',
      ]);
      await expect(tables.columnCells(tableId, 'Last Name')).toHaveText([
        'Doe',
        'Bach',
        'Smith',
        'Conway',
      ]);
    });

    test(`${tableId} sorts by Email and by First Name`, async ({ page }) => {
      const tables = new SortableTablesPage(page);
      await tables.open();

      await tables.sortBy(tableId, 'Email');
      await expect(tables.columnCells(tableId, 'Email')).toHaveText([
        'fbach@yahoo.com',
        'jdoe@hotmail.com',
        'jsmith@gmail.com',
        'tconway@earthlink.net',
      ]);
      await expect(tables.columnCells(tableId, 'Last Name')).toHaveText([
        'Bach',
        'Doe',
        'Smith',
        'Conway',
      ]);

      await tables.sortBy(tableId, 'Email');
      await expect(tables.columnCells(tableId, 'Email')).toHaveText([
        'tconway@earthlink.net',
        'jsmith@gmail.com',
        'jdoe@hotmail.com',
        'fbach@yahoo.com',
      ]);

      await tables.sortBy(tableId, 'First Name');
      await expect(tables.columnCells(tableId, 'First Name')).toHaveText([
        'Frank',
        'Jason',
        'John',
        'Tim',
      ]);
      await expect(tables.columnCells(tableId, 'Last Name')).toHaveText([
        'Bach',
        'Doe',
        'Smith',
        'Conway',
      ]);

      await tables.sortBy(tableId, 'First Name');
      await expect(tables.columnCells(tableId, 'First Name')).toHaveText([
        'Tim',
        'John',
        'Jason',
        'Frank',
      ]);
    });
  }
});
