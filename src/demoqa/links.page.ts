import type { Locator, Page } from '@playwright/test';

/**
 * Elements Links at /links.
 * Home and the second Home link (the name is Home plus a random suffix)
 * open the DemoQA home page in a new tab. The api-call links stay on
 * this page and fill #linkResponse. The page spells that sentence
 * "staus". The response node is absent until one of those links is clicked.
 */
export class LinksPage {
  readonly homeLink: Locator;
  /** Accessible name is Home plus a random suffix, so this stays on the id. */
  readonly dynamicHomeLink: Locator;
  readonly createdLink: Locator;
  readonly noContentLink: Locator;
  readonly movedLink: Locator;
  readonly badRequestLink: Locator;
  readonly unauthorizedLink: Locator;
  readonly forbiddenLink: Locator;
  readonly notFoundLink: Locator;
  /** Absent until an api-call link is clicked. */
  readonly linkResponse: Locator;

  constructor(private readonly page: Page) {
    this.homeLink = page.locator('#simpleLink');
    this.dynamicHomeLink = page.locator('#dynamicLink');
    this.createdLink = page.locator('#created');
    this.noContentLink = page.locator('#no-content');
    this.movedLink = page.locator('#moved');
    this.badRequestLink = page.locator('#bad-request');
    this.unauthorizedLink = page.locator('#unauthorized');
    this.forbiddenLink = page.locator('#forbidden');
    this.notFoundLink = page.locator('#invalid-url');
    this.linkResponse = page.locator('#linkResponse');
  }

  async open(): Promise<void> {
    await this.page.goto('/links');
  }
}
