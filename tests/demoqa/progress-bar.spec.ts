import { expect, test } from '../../src/demoqa/test';

test.describe('progress bar', () => {
  test('starts at zero with Start and no Reset', async ({ progressBar }) => {
    await expect(progressBar.bar).toHaveAttribute('aria-valuenow', '0');
    await expect(progressBar.bar).toHaveAttribute('aria-valuemin', '0');
    await expect(progressBar.bar).toHaveAttribute('aria-valuemax', '100');
    await expect(progressBar.bar).toHaveText('0%');
    await expect(progressBar.bar).toHaveClass('progress-bar bg-info');
    await expect(progressBar.startStopButton).toHaveText('Start');
    await expect(progressBar.resetButton).toHaveCount(0);
  });

  test('stops below 100, then finishes and resets', async ({ progressBar }) => {
    await progressBar.start();
    await expect(progressBar.startStopButton).toHaveText('Stop');
    await expect(progressBar.bar).not.toHaveAttribute('aria-valuenow', '0');

    await progressBar.stop();
    await expect(progressBar.startStopButton).toHaveText('Start');

    const paused = await progressBar.bar.getAttribute('aria-valuenow');
    expect(paused).toMatch(/^[1-9]\d?$/);
    await expect(progressBar.bar).toHaveAttribute('aria-valuenow', `${paused}`);
    await expect(progressBar.bar).toHaveText(`${paused}%`);
    await expect(progressBar.bar).toHaveClass('progress-bar bg-info');
    await expect(progressBar.resetButton).toHaveCount(0);

    await progressBar.start();
    const resumed = Number(await progressBar.bar.getAttribute('aria-valuenow'));
    expect(resumed).toBeGreaterThanOrEqual(Number(paused));
    await expect(progressBar.startStopButton).toHaveText('Stop');

    // A full run takes about ten seconds, past the default expect timeout.
    await expect(progressBar.bar).toHaveAttribute('aria-valuenow', '100', { timeout: 20_000 });
    await expect(progressBar.bar).toHaveText('100%');
    await expect(progressBar.bar).toHaveClass('progress-bar bg-success');
    await expect(progressBar.startStopButton).toHaveCount(0);
    await expect(progressBar.resetButton).toBeVisible();
    await expect(progressBar.resetButton).toHaveText('Reset');

    await progressBar.reset();
    await expect(progressBar.bar).toHaveAttribute('aria-valuenow', '0');
    await expect(progressBar.bar).toHaveText('0%');
    await expect(progressBar.bar).toHaveClass('progress-bar bg-info');
    await expect(progressBar.startStopButton).toHaveText('Start');
    await expect(progressBar.resetButton).toHaveCount(0);
  });
});
