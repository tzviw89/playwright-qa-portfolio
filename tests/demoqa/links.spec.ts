import { expect, test } from '../../src/demoqa/test';

const homeUrl = 'https://demoqa.com/';

const apiLinks = [
  {
    click: 'createdLink',
    path: '/created',
    status: 201,
    message: 'Link has responded with staus 201 and status text Created',
  },
  {
    click: 'noContentLink',
    path: '/no-content',
    status: 204,
    message: 'Link has responded with staus 204 and status text No Content',
  },
  {
    click: 'movedLink',
    path: '/moved',
    status: 301,
    message: 'Link has responded with staus 301 and status text Moved Permanently',
  },
  {
    click: 'badRequestLink',
    path: '/bad-request',
    status: 400,
    message: 'Link has responded with staus 400 and status text Bad Request',
  },
  {
    click: 'unauthorizedLink',
    path: '/unauthorized',
    status: 401,
    message: 'Link has responded with staus 401 and status text Unauthorized',
  },
  {
    click: 'forbiddenLink',
    path: '/forbidden',
    status: 403,
    message: 'Link has responded with staus 403 and status text Forbidden',
  },
  {
    click: 'notFoundLink',
    path: '/invalid-url',
    status: 404,
    message: 'Link has responded with staus 404 and status text Not Found',
  },
] as const;

test.describe('links', () => {
  test('opens the DemoQA home page from both Home links', async ({ links, page, context }) => {
    const firstPopupPromise = page.waitForEvent('popup');
    await links.homeLink.click();
    const firstPopup = await firstPopupPromise;
    await expect(firstPopup).toHaveURL(homeUrl);

    const secondPopupPromise = page.waitForEvent('popup');
    await links.dynamicHomeLink.click();
    const secondPopup = await secondPopupPromise;
    await expect(secondPopup).toHaveURL(homeUrl);

    await expect.poll(() => context.pages().map((opened) => opened.url())).toEqual(
      expect.arrayContaining([page.url(), homeUrl]),
    );
    expect(context.pages()).toHaveLength(3);
  });

  test('shows the status code and status text for each api call link', async ({ links, page }) => {
    await expect(links.linkResponse).toHaveCount(0);

    for (const apiLink of apiLinks) {
      const responsePromise = page.waitForResponse(
        (response) => new URL(response.url()).pathname === apiLink.path,
      );
      await links[apiLink.click].click();
      const response = await responsePromise;

      expect(response.status()).toBe(apiLink.status);
      await expect(links.linkResponse).toHaveText(apiLink.message);
    }
  });
});
