import type { Locator, Page } from '@playwright/test';

/**
 * Alerts, Frame & Windows Modal Dialogs at /modal-dialogs.
 * Neither dialog is mounted until its button is clicked, and the
 * dialog is removed after it closes. The header X and the footer
 * Close button are both named Close, so the footer buttons are
 * pinned to their ids and the X is the header button.btn-close.
 */
export class ModalDialogsPage {
  readonly smallModalButton: Locator;
  readonly largeModalButton: Locator;
  /** Absent until a modal button is clicked. */
  readonly dialog: Locator;
  readonly smallTitle: Locator;
  readonly largeTitle: Locator;
  readonly body: Locator;
  readonly smallClose: Locator;
  readonly largeClose: Locator;
  readonly dismissButton: Locator;

  constructor(private readonly page: Page) {
    this.smallModalButton = page.locator('#showSmallModal');
    this.largeModalButton = page.locator('#showLargeModal');
    this.dialog = page.getByRole('dialog');
    this.smallTitle = page.locator('#example-modal-sizes-title-sm');
    this.largeTitle = page.locator('#example-modal-sizes-title-lg');
    this.body = this.dialog.locator('.modal-body');
    this.smallClose = page.locator('#closeSmallModal');
    this.largeClose = page.locator('#closeLargeModal');
    this.dismissButton = this.dialog.locator('button.btn-close');
  }

  async open(): Promise<void> {
    await this.page.goto('/modal-dialogs');
  }

  async showSmall(): Promise<void> {
    await this.smallModalButton.click();
  }

  async showLarge(): Promise<void> {
    await this.largeModalButton.click();
  }

  async closeSmall(): Promise<void> {
    await this.smallClose.click();
  }

  async closeLarge(): Promise<void> {
    await this.largeClose.click();
  }

  /** Clicks the header X. */
  async closeWithX(): Promise<void> {
    await this.dismissButton.click();
  }
}
