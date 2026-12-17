import { defineConfig, devices, type Project } from '@playwright/test';

/**
 * One project per practice site so baseURL and folders stay isolated.
 * Add a project when a new suite lands; don't point this repo at private apps.
 *
 * Phone projects emulate a device in Chromium. They are not native apps and
 * not WebKit. devices['iPhone 13'] sets defaultBrowserType to webkit; override
 * it (and browserName) to chromium so CI keeps the existing Chromium install.
 * Viewport, user agent, touch, and isMobile still come from the iPhone preset.
 * Pixel 7 already selects Chromium. grep limits these projects to @mobile.
 * Each site keeps its own baseURL, so the pair is registered per site.
 */
const iphoneOnChromium = {
  ...devices['iPhone 13'],
  defaultBrowserType: 'chromium' as const,
  browserName: 'chromium' as const,
};

function mobileProjects(options: {
  site: string;
  testDir: string;
  baseURL: string;
  timeout?: number;
  navigationTimeout?: number;
}): Project[] {
  const use = {
    baseURL: options.baseURL,
    ...(options.navigationTimeout !== undefined
      ? { navigationTimeout: options.navigationTimeout }
      : {}),
  };
  const shared = {
    testDir: options.testDir,
    grep: /@mobile/,
    ...(options.timeout !== undefined ? { timeout: options.timeout } : {}),
  };

  return [
    {
      name: `mobile-iphone-${options.site}`,
      ...shared,
      use: { ...iphoneOnChromium, ...use },
    },
    {
      name: `mobile-pixel-${options.site}`,
      ...shared,
      use: { ...devices['Pixel 7'], ...use },
    },
  ];
}

export default defineConfig({
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI
    ? [
        ['github'],
        ['html', { open: 'never' }],
        ['json', { outputFile: 'test-results/results.json' }],
      ]
    : [
        ['list'],
        ['html', { open: 'never' }],
        ['json', { outputFile: 'test-results/results.json' }],
      ],
  use: {
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },
  projects: [
    {
      name: 'saucedemo',
      testDir: './tests/saucedemo',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://www.saucedemo.com',
      },
    },
    {
      name: 'the-internet',
      testDir: './tests/the-internet',
      timeout: 60_000,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://the-internet.herokuapp.com',
        navigationTimeout: 45_000,
      },
    },
    {
      // Request-only project against the public Restful Booker practice API.
      // Heroku dynos can cold-start; keep a longer timeout like the-internet.
      name: 'restful-booker',
      testDir: './tests/restful-booker',
      timeout: 45_000,
      use: {
        baseURL: 'https://restful-booker.herokuapp.com',
        extraHTTPHeaders: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    },
    {
      // Request-only project against the public Swagger Petstore demo.
      // The store is shared and sometimes slow; keep a longer timeout.
      // The trailing slash is required. Client paths are relative (`pet`, not
      // `/pet`); a leading slash would replace `/v2` and 404 at the host root.
      name: 'petstore',
      testDir: './tests/petstore',
      timeout: 45_000,
      use: {
        baseURL: 'https://petstore.swagger.io/v2/',
        extraHTTPHeaders: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    },
    {
      // Request-only project against the public Practice Software Testing API.
      // Catalog reads only: no auth headers and no writes.
      name: 'practice-api',
      testDir: './tests/practice-api',
      use: {
        baseURL: 'https://api.practicesoftwaretesting.com',
        extraHTTPHeaders: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    },
    {
      name: 'demoqa',
      testDir: './tests/demoqa',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://demoqa.com',
      },
    },
    {
      // Client Side Delay inserts its label after 15s, so the default 30s is tight.
      name: 'uitestingplayground',
      testDir: './tests/uitestingplayground',
      timeout: 45_000,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://uitestingplayground.com',
      },
    },
    ...mobileProjects({
      site: 'saucedemo',
      testDir: './tests/saucedemo',
      baseURL: 'https://www.saucedemo.com',
    }),
    ...mobileProjects({
      site: 'the-internet',
      testDir: './tests/the-internet',
      baseURL: 'https://the-internet.herokuapp.com',
      timeout: 60_000,
      navigationTimeout: 45_000,
    }),
  ],
});

