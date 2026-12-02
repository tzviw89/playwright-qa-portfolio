import { expect, test } from '../../src/demoqa/test';

test.describe('tool tips', () => {
  test('shows the button tip, then replaces it with the text field tip', async ({ toolTips }) => {
    await expect(toolTips.tip('button')).toBeHidden();
    await expect(toolTips.tip('textField')).toBeHidden();

    await toolTips.button.hover();
    await expect(toolTips.tip('button')).toHaveText('You hovered over the Button');
    await expect(toolTips.tip('textField')).toBeHidden();

    await toolTips.textField.hover();
    await expect(toolTips.tip('textField')).toHaveText('You hovered over the text field');
    await expect(toolTips.tip('button')).toBeHidden();
  });

  test('shows the Contrary tip, then replaces it with the section tip', async ({ toolTips }) => {
    await expect(toolTips.tip('contrary')).toBeHidden();
    await expect(toolTips.tip('section')).toBeHidden();

    await toolTips.contraryLink.hover();
    await expect(toolTips.tip('contrary')).toHaveText('You hovered over the Contrary');
    await expect(toolTips.tip('section')).toBeHidden();

    await toolTips.sectionLink.hover();
    await expect(toolTips.tip('section')).toHaveText('You hovered over the 1.10.32');
    await expect(toolTips.tip('contrary')).toBeHidden();
    await expect(toolTips.tip('button')).toBeHidden();
    await expect(toolTips.tip('textField')).toBeHidden();
  });
});
