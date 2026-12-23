import type { Locator, Page } from '@playwright/test';

export const sortableTableIds = ['table1', 'table2'] as const;
export type SortableTableId = (typeof sortableTableIds)[number];

export const sortColumns = ['Last Name', 'First Name', 'Email', 'Due'] as const;
export type SortColumn = (typeof sortColumns)[number];

const columnIndex: Record<SortColumn, number> = {
  'Last Name': 1,
  'First Name': 2,
  Email: 3,
  Due: 4,
};

/**
 * /tables. Example 1 (#table1) has no cell classes. Example 2 (#table2) marks
 * each cell. Both tables use the same tablesorter headers.
 */
export class SortableTablesPage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Data Tables' });
  }

  table(id: SortableTableId): Locator {
    return this.page.locator(`#${id}`);
  }

  header(id: SortableTableId, column: SortColumn): Locator {
    return this.table(id).getByRole('columnheader', { name: column, exact: true });
  }

  columnCells(id: SortableTableId, column: SortColumn): Locator {
    return this.table(id).locator(`tbody tr td:nth-child(${columnIndex[column]})`);
  }

  async open(): Promise<void> {
    await this.page.goto('/tables');
  }

  async sortBy(id: SortableTableId, column: SortColumn): Promise<void> {
    await this.header(id, column).click();
  }

  async columnTexts(id: SortableTableId, column: SortColumn): Promise<string[]> {
    return this.columnCells(id, column).allTextContents();
  }
}
