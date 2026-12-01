import { expect, test } from '../../src/demoqa/test';

test.describe('tabs', () => {
  test('starts on What and leaves More disabled', async ({ tabs }) => {
    await expect(tabs.tab('What')).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.panel('What')).toContainText(
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    );

    await expect(tabs.tab('Origin')).toHaveAttribute('aria-selected', 'false');
    await expect(tabs.panel('Origin')).toBeHidden();

    await expect(tabs.tab('Use')).toHaveAttribute('aria-selected', 'false');
    await expect(tabs.panel('Use')).toBeHidden();

    await expect(tabs.tab('More')).toBeDisabled();
    await expect(tabs.tab('More')).toHaveAttribute('aria-selected', 'false');
    await expect(tabs.panel('More')).toBeHidden();
  });

  test('shows Origin and then Use when those tabs are selected', async ({ tabs }) => {
    await tabs.select('Origin');

    await expect(tabs.tab('Origin')).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.panel('Origin')).toContainText(
      'Contrary to popular belief, Lorem Ipsum is not simply random text.',
    );
    await expect(tabs.panel('Origin')).toContainText(
      'The standard chunk of Lorem Ipsum used since the 1500s is reproduced below',
    );
    await expect(tabs.tab('What')).toHaveAttribute('aria-selected', 'false');
    await expect(tabs.panel('What')).toBeHidden();
    await expect(tabs.panel('Use')).toBeHidden();

    await tabs.select('Use');

    await expect(tabs.tab('Use')).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.panel('Use')).toContainText(
      'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    );
    await expect(tabs.tab('Origin')).toHaveAttribute('aria-selected', 'false');
    await expect(tabs.panel('Origin')).toBeHidden();
    await expect(tabs.panel('What')).toBeHidden();

    await expect(tabs.tab('More')).toBeDisabled();
    await expect(tabs.panel('More')).toBeHidden();
  });
});
