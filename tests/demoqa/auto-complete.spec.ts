import { expect, test } from '../../src/demoqa/test';

test.describe('auto complete', () => {
  test('filters multiple colors, removes one, and ignores unknown text', async ({
    autoComplete,
  }) => {
    await expect(autoComplete.multipleValues).toHaveCount(0);
    await expect(autoComplete.multipleInput).toHaveValue('');
    await expect(autoComplete.multipleOptions).toHaveCount(0);

    await autoComplete.typeMultiple('Re');
    await expect(autoComplete.multipleOptions).toHaveText(['Red', 'Green']);

    await autoComplete.chooseMultiple('Red');
    await expect(autoComplete.multipleValues).toHaveText(['Red']);
    await expect(autoComplete.multipleInput).toHaveValue('');
    await expect(autoComplete.multipleOptions).toHaveCount(0);

    await autoComplete.typeMultiple('Bl');
    await expect(autoComplete.multipleOptions).toHaveText(['Blue', 'Black']);

    await autoComplete.chooseMultiple('Blue');
    await autoComplete.typeMultiple('Bla');
    await expect(autoComplete.multipleOptions).toHaveText(['Black']);

    await autoComplete.chooseMultiple('Black');
    await expect(autoComplete.multipleValues).toHaveText(['Red', 'Blue', 'Black']);

    await autoComplete.removeColor('Blue');
    await expect(autoComplete.multipleValues).toHaveText(['Red', 'Black']);

    await autoComplete.typeMultiple('zzz');
    await expect(autoComplete.multipleInput).toHaveValue('zzz');
    await expect(autoComplete.multipleOptions).toHaveCount(0);
    await expect(autoComplete.multipleValues).toHaveText(['Red', 'Black']);
  });

  test('replaces the single color', async ({ autoComplete }) => {
    await expect(autoComplete.singleValue).toHaveCount(0);
    await expect(autoComplete.singleInput).toHaveValue('');

    await autoComplete.typeSingle('Wh');
    await expect(autoComplete.singleOptions).toHaveText(['White']);

    await autoComplete.chooseSingle('White');
    await expect(autoComplete.singleValue).toHaveText('White');
    await expect(autoComplete.singleInput).toHaveValue('');
    await expect(autoComplete.singleOptions).toHaveCount(0);

    await autoComplete.typeSingle('Ind');
    await expect(autoComplete.singleInput).toHaveValue('Ind');
    await expect(autoComplete.singleValue).toHaveCount(0);
    await expect(autoComplete.singleOptions).toHaveText(['Indigo']);

    await autoComplete.chooseSingle('Indigo');
    await expect(autoComplete.singleValue).toHaveText('Indigo');
    await expect(autoComplete.singleInput).toHaveValue('');
  });
});
