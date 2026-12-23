import type { Locator, Page } from '@playwright/test';

/**
 * Elements Upload and Download at /upload-download.
 * Download is an anchor with role button. Its href is a JPEG data URL
 * and the download attribute names the file sampleFile.jpeg.
 * #uploadedFilePath is absent until a file is chosen, then it shows
 * C:\fakepath\ plus the filename.
 */
export class UploadDownloadPage {
  readonly downloadButton: Locator;
  readonly uploadFile: Locator;
  /** Absent until a file is chosen. */
  readonly uploadedFilePath: Locator;

  constructor(private readonly page: Page) {
    this.downloadButton = page.locator('#downloadButton');
    this.uploadFile = page.locator('#uploadFile');
    this.uploadedFilePath = page.locator('#uploadedFilePath');
  }

  async open(): Promise<void> {
    await this.page.goto('/upload-download');
  }
}
