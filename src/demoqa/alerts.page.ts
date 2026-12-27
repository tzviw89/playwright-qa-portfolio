import type { Locator, Page } from '@playwright/test';

/**
 * Alerts, Frame & Windows Alerts at /alerts.
 * All four buttons are named Click me, so they are pinned to their ids.
 * The prompt button id is spelled promtButton. #confirmResult and
 * #promptResult are absent until those dialogs close.
 */
export class AlertsPage {
  readonly alertButton: Locator;
  readonly timerAlertButton: Locator;
  readonly confirmButton: Locator;
  readonly promptButton: Locator;
  /** Absent until the confirm box is accepted or dismissed. */
  readonly confirmResult: Locator;
  /** Absent until the prompt box is accepted. */
  readonly promptResult: Locator;

  constructor(private readonly page: Page) {
    this.alertButton = page.locator('#alertButton');
    this.timerAlertButton = page.locator('#timerAlertButton');
    this.confirmButton = page.locator('#confirmButton');
    this.promptButton = page.locator('#promtButton');
    this.confirmResult = page.locator('#confirmResult');
    this.promptResult = page.locator('#promptResult');
  }

  async open(): Promise<void> {
    await this.page.goto('/alerts');
  }
}
