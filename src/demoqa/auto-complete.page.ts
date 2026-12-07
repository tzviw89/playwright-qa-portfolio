import type { Locator, Page } from '@playwright/test';

/**
 * Widgets Auto Complete at /auto-complete. Both fields are react-select
 * comboboxes. The suggestion list stays unmounted until the typed text
 * matches a color, and a chosen color leaves that list. Multiple keeps
 * every choice as a chip. Single keeps one and replaces it.
 */
export class AutoCompletePage {
  readonly multipleInput: Locator;
  /**
   * Chip text. The label has no role; multiValue is the stable part of the
   * generated class name.
   */
  readonly multipleValues: Locator;
  readonly multipleOptions: Locator;
  readonly singleInput: Locator;
  /** Absent until a color is chosen, and while a new query is typed. */
  readonly singleValue: Locator;
  readonly singleOptions: Locator;

  private readonly multiple: Locator;
  private readonly single: Locator;

  constructor(private readonly page: Page) {
    this.multiple = page.locator('#autoCompleteMultipleContainer');
    this.single = page.locator('#autoCompleteSingleContainer');
    this.multipleInput = page.locator('#autoCompleteMultipleInput');
    this.multipleValues = this.multiple.locator('[class*="multiValue"] > div:first-child');
    this.multipleOptions = this.suggestions(this.multiple).getByRole('option');
    this.singleInput = page.locator('#autoCompleteSingleInput');
    this.singleValue = this.single.locator('[class*="singleValue"]');
    this.singleOptions = this.suggestions(this.single).getByRole('option');
  }

  async open(): Promise<void> {
    await this.page.goto('/auto-complete');
  }

  /** The menu renders inside that container, and only after a match. */
  private suggestions(container: Locator): Locator {
    return container.locator('[id$="-listbox"]');
  }

  async typeMultiple(text: string): Promise<void> {
    await this.multipleInput.fill(text);
  }

  async chooseMultiple(color: string): Promise<void> {
    await this.suggestions(this.multiple).getByRole('option', { name: color, exact: true }).click();
  }

  async removeColor(color: string): Promise<void> {
    await this.multiple.getByRole('button', { name: `Remove ${color}` }).click();
  }

  async typeSingle(text: string): Promise<void> {
    await this.singleInput.fill(text);
  }

  async chooseSingle(color: string): Promise<void> {
    await this.suggestions(this.single).getByRole('option', { name: color, exact: true }).click();
  }
}
