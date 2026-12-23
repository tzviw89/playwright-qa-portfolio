import { stat } from 'node:fs/promises';
import { expect, test } from '../../src/demoqa/test';

const sampleFileName = 'sampleFile.jpeg';
const uploadFileName = 'upload-sample.txt';

test.describe('upload and download', () => {
  test('downloads the sample file from the Download button', async ({ uploadDownload, page }) => {
    const downloadPromise = page.waitForEvent('download');
    await uploadDownload.downloadButton.click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe(sampleFileName);
    const downloadedPath = await download.path();
    expect(downloadedPath).toBeTruthy();
    const { size } = await stat(downloadedPath!);
    expect(size).toBeGreaterThan(0);
  });

  test('shows the chosen filename in the uploaded path', async ({ uploadDownload }) => {
    await expect(uploadDownload.uploadedFilePath).toHaveCount(0);

    await uploadDownload.uploadFile.setInputFiles({
      name: uploadFileName,
      mimeType: 'text/plain',
      buffer: Buffer.from('playwright portfolio upload sample\n'),
    });

    await expect(uploadDownload.uploadedFilePath).toHaveText(`C:\\fakepath\\${uploadFileName}`);
  });
});
