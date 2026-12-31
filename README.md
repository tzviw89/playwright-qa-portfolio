# playwright-qa-portfolio

[![Playwright](https://github.com/tzviw89/playwright-qa-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/tzviw89/playwright-qa-portfolio/actions/workflows/playwright.yml)

Playwright Test suites against public practice sites — four desktop UI projects, three API projects, and Chromium phone emulation for tests tagged `@mobile`. The structure is the part worth reading: one Playwright project per site, page objects (or a thin request client) next to the screens they wrap, and fixtures only where shared setup would otherwise repeat.

Nothing here targets a private or employer application. The accounts below are the ones the sandboxes publish themselves.

## Covered now

### [Sauce Demo](https://www.saucedemo.com/) (Swag Labs)

Login, catalog sorting, the cart badge, the burger menu, and checkout. Tax is asserted, not just the thank-you message: Swag Labs charges 8% of the item subtotal, rounds that tax to the cent, and adds it back.

| Spec | What it checks |
| --- | --- |
| `tests/saucedemo/login.spec.ts` | standard user, locked-out user, bad password, blank username |
| `tests/saucedemo/inventory.spec.ts` | default A–Z order, Z–A, price low to high, cart badge, logout |
| `tests/saucedemo/menu.spec.ts` | burger menu starts closed, open shows All Items, About, Logout, and Reset App State, close hides them, All Items from the cart or a product page, Reset App State clears the cart badge |
| `tests/saucedemo/checkout.spec.ts` | taxed total after removing a line, required first/last/postal fields, continue after fixing validation |

### [The Internet](https://the-internet.herokuapp.com/)

Elemental Selenium exercises. Heroku sometimes takes a while to answer, so this project has a longer timeout than Swag Labs.

| Spec | What it checks |
| --- | --- |
| `tests/the-internet/form-auth.spec.ts` | published demo user, logout, rejected password |
| `tests/the-internet/checkboxes.spec.ts` | default state, then both toggled |
| `tests/the-internet/dropdown.spec.ts` | selecting an option |
| `tests/the-internet/dynamic-loading.spec.ts` | the heading is absent until Start finishes |
| `tests/the-internet/javascript-alerts.spec.ts` | accept a JS alert, dismiss a confirm, fill a prompt |
| `tests/the-internet/file-upload.spec.ts` | upload via `setInputFiles`, assert the shown filename |
| `tests/the-internet/dynamic-controls.spec.ts` | async remove/add checkbox, enable/disable text input |
| `tests/the-internet/hovers.spec.ts` | hovering an avatar shows that user's name and profile link |
| `tests/the-internet/key-presses.spec.ts` | the result names the key that was pressed |
| `tests/the-internet/add-remove-elements.spec.ts` | Add Element creates Delete buttons; Delete removes one |
| `tests/the-internet/status-codes.spec.ts` | clicking 200, 301, 404, and 500 lands on that status page |
| `tests/the-internet/basic-auth.spec.ts` | published admin/admin; a request without credentials returns 401 |
| `tests/the-internet/sortable-tables.spec.ts` | both tables: Last Name ascending and descending, Due as dollar amounts (`$50.00`, `$51.00`, `$100.00`), Email and First Name |
| `tests/the-internet/multiple-windows.spec.ts` | Click Here opens /windows/new with New Window; the original /windows page stays; a second tab does the same, and closing the new tabs leaves the original page usable |
| `tests/the-internet/context-menu.spec.ts` | right-clicking the hot spot opens a JS alert; a left click does not |
| `tests/the-internet/horizontal-slider.spec.ts` | starts at 0; ArrowRight steps by 0.5 and the displayed value updates; End goes to 5 and Home back to 0 |

### [Restful Booker](https://restful-booker.herokuapp.com/) (API)

Request-only project against the public Restful Booker practice API. Specs use Playwright's `request` fixture — no browser, no page objects. `src/restful-booker/client.ts` wraps auth, create, read, PUT, PATCH, and delete. Payloads come from `sampleBooking()`. The published demo admin account is the `admin` constant in `src/restful-booker/accounts.ts` (`admin` / `password123`).

Each booking test creates its own record and passes the id to the `bookings` fixture, which deletes it afterwards. The demo keeps bookings in memory and can drop them on restart; a cleanup delete that finds nothing (404 or 405) is ignored. The delete check itself still expects 201, then 404 on the following read. A delete with no token expects 403, and the booking is still there.

| Spec | What it checks |
| --- | --- |
| `tests/restful-booker/health.spec.ts` | `GET /ping` returns 201 |
| `tests/restful-booker/booking.spec.ts` | auth token; create then read fields; PUT and PATCH, then delete (201, then 404); delete without a token returns 403 |

### [Swagger Petstore](https://petstore.swagger.io/v2) (API)

Request-only project against the public Swagger Petstore demo. Specs use Playwright's `request` fixture — no browser, no page objects. `src/petstore/client.ts` wraps create, read, PUT, find by status, and delete. Payloads come from `samplePet()`, which assigns a fresh id in a high range so a run does not collide with the small ids the shared store keeps rewriting. These calls do not send an api key.

Each pet test creates its own record and passes the id to the `pets` fixture, which deletes it afterwards. A cleanup delete that finds nothing (404) is ignored. The delete check itself still expects 200, then 404 on the following read. Find-by-status only checks that this pet is in the list; the other rows belong to everyone else using the demo.

| Spec | What it checks |
| --- | --- |
| `tests/petstore/pet.spec.ts` | create, read by id, PUT, find by status, delete (200, then GET 404) |

### [Practice Software Testing](https://api.practicesoftwaretesting.com/) (API)

Request-only project against the public Practice Software Testing catalog. Specs use Playwright's `request` fixture — no browser, no page objects, no login. `src/practice-api/client.ts` wraps the GETs. The suite does not create or update anything.

`GET /products` returns a page (`current_page`, `data`, `from`, `last_page`, `per_page`, `to`, `total`). Counts and page size come from that payload. Each row is checked for the product fields the catalog returns, including category, brand, and image. One id from the list is read with `GET /products/{id}`; the detail adds `specs`, and the shared fields are compared to the list row. `q` filters by product name, case-insensitively. The search test uses a name from the list, then checks that every hit contains it. Categories and brands are arrays. An unknown product id returns 404 with `Requested item not found`. The `productPage` fixture loads the first page for specs that need a real id.

| Spec | What it checks |
| --- | --- |
| `tests/practice-api/products.spec.ts` | paginated product list, read by id, `q` name filter, unknown id 404 |
| `tests/practice-api/catalog.spec.ts` | categories (including parent ids), brands |

### [DemoQA](https://demoqa.com/)

Practice Form, Web Tables, Text Box, Radio Button, Buttons, Check Box, Select Menu, Date Picker, Accordian, Tabs, Tool Tips, Slider, Progress Bar, Auto Complete, Sortable, Selectable, Droppable, Resizable, Dragabble, Menu, Modal Dialogs, Links, Broken Links - Images, Upload and Download, Dynamic Properties, Frames, Alerts, Nested Frames, and Browser Windows. Third-party ad domains are aborted on the browser context (`src/demoqa/ads.ts`) so overlays never cover Submit, radio labels, table actions, the button row, the check box tree, the select menus, the date pickers, the accordian headings, the tab headings, the tool tip targets, the slider, the progress bar, the auto complete fields, the sortable list and grid, the selectable list and grid, the droppable boxes, the resizable handles, the dragabble boxes, the menu items, the modal buttons, the links, the broken links and images, the download button and the upload input, the Dynamic Properties buttons, the frames, the alert buttons, the nested frames, or the browser window buttons.

| Spec | What it checks |
| --- | --- |
| `tests/demoqa/practice-form.spec.ts` | required fields appear in the confirmation modal; missing first name stays on the form |
| `tests/demoqa/web-tables.spec.ts` | add a row, find it by search, delete it |
| `tests/demoqa/text-box.spec.ts` | submitted name, email, and addresses appear in the output; invalid email shows an error and no output |
| `tests/demoqa/radio-button.spec.ts` | Yes and Impressive can be selected; No is disabled |
| `tests/demoqa/buttons.spec.ts` | double click, right click, and dynamic click each show their message |
| `tests/demoqa/checkbox.spec.ts` | a checked leaf is listed on its own; a parent checks its children and turns mixed when one is cleared |
| `tests/demoqa/select-menu.spec.ts` | a grouped option replaced by a root option, a title, the old-style color, several colors with one removed, and the standard multi-select |
| `tests/demoqa/date-picker.spec.ts` | the open calendar matches the field; a chosen month, year, and day; previous and next month; a typed leap day kept and an impossible day rejected; a date and time from the time list |
| `tests/demoqa/accordian.spec.ts` | the first section starts open; opening another section closes the one that was open; clicking the open section collapses it |
| `tests/demoqa/tabs.spec.ts` | What starts selected; Origin and Use each show their text; More is disabled |
| `tests/demoqa/tool-tips.spec.ts` | the button, the text field, Contrary, and 1.10.32 each show their tip, and the previous tip hides |
| `tests/demoqa/slider.spec.ts` | the slider and value box start at 25; setting the slider and the keyboard both update the box |
| `tests/demoqa/progress-bar.spec.ts` | starts at 0% with Start and no Reset; Stop pauses it below 100; it runs to 100% with Reset, and Reset returns it to 0% |
| `tests/demoqa/auto-complete.spec.ts` | a typed fragment lists the matching colors; chosen colors stay as chips and leave the list, and one can be removed; an unknown string adds nothing; the single color is replaced |
| `tests/demoqa/sortable.spec.ts` | the list starts in order and an item moves down and up; the grid starts in order, one item moves across the row, and a lower item moves up |
| `tests/demoqa/selectable.spec.ts` | the list starts with nothing selected; a click selects an item and a second click clears it; two items stay selected together; the grid does the same, and the list panel is hidden while the grid is shown |
| `tests/demoqa/droppable.spec.ts` | Simple starts as Drop Here and a drop turns the target into Dropped!; on Accept, Not Acceptable leaves Drop here and Acceptable turns the target into Dropped! |
| `tests/demoqa/resizable.spec.ts` | both boxes start at 200x200; the upper box grows, then stops at 500x300 and at 150x150; the lower box grows past 500x300 and shrinks below 150x150 |
| `tests/demoqa/dragabble.spec.ts` | Drag me follows the pointer on both axes; Only X stays on its row and Only Y stays in its column; the contained box stops at the container edges |
| `tests/demoqa/menu.spec.ts` | the top items are shown and both nested lists are hidden; Main Item 2 shows Sub Item, Sub Item, and SUB SUB LIST while the inner list stays hidden; SUB SUB LIST shows Sub Sub Item 1 and 2; leaving the item hides both lists |
| `tests/demoqa/modal-dialogs.spec.ts` | neither dialog is open; Small Modal shows "This is a small modal. It has very less content" and closes from Close and from the X; Large Modal shows its title and the lorem ipsum body and closes; both buttons are back and no dialog is open |
| `tests/demoqa/links.spec.ts` | Home and the second Home link open the DemoQA home page in a new tab; Created, No Content, Moved, Bad Request, Unauthorized, Forbidden, and Not Found each show the status code and status text |
| `tests/demoqa/broken-links-images.spec.ts` | the Valid image and the Broken image both fail to load; Valid Link opens the DemoQA home page; Broken Link lands on a page that shows the 500 status code |
| `tests/demoqa/upload-download.spec.ts` | Download saves sampleFile.jpeg; choosing a file shows that filename in the uploaded path |
| `tests/demoqa/dynamic-properties.spec.ts` | the random-id text is visible; Will enable 5 seconds starts disabled and then enables; Color Change gains the danger class and color; Visible After 5 Seconds is absent, then shown |
| `tests/demoqa/frames.spec.ts` | the large frame is 500x350 and the smaller frame is 100x100; both iframes show "This is a sample page" |
| `tests/demoqa/alerts.spec.ts` | Click me shows "You clicked a button"; the delayed alert appears after about five seconds; confirm Ok shows "You selected Ok" and Cancel shows "You selected Cancel"; a prompt name shows "You entered" that name |
| `tests/demoqa/nested-frames.spec.ts` | the parent frame is 500x350 and its body reads "Parent frame"; the nested child iframe reads "Child Iframe" |
| `tests/demoqa/browser-windows.spec.ts` | New Tab and New Window open /sample with "This is a sample page"; New Window Message opens a popup with the share text |

### [UI Testing Playground](http://uitestingplayground.com/)

Locator and synchronization exercises. The client-delay label is inserted after 15 seconds, so this project uses a longer test timeout and the assertion waits — there is no `waitForTimeout`.

| Spec | What it checks |
| --- | --- |
| `tests/uitestingplayground/dynamic-id.spec.ts` | the button is clicked by its name; the generated id changes on reload |
| `tests/uitestingplayground/client-delay.spec.ts` | the calculated label is absent until client-side processing finishes |
| `tests/uitestingplayground/text-input.spec.ts` | the button label becomes the text entered in the field |
| `tests/uitestingplayground/visibility.spec.ts` | removed, zero-width, and styled-out buttons are hidden; opacity 0, offscreen, and overlapped buttons stay visible |

`@smoke` is the short path: Sauce Demo standard-user login and checkout total, The Internet form auth and dynamic loading, Restful Booker ping, DemoQA practice-form submit, and UI Testing Playground dynamic id and text input. CI runs the full suite.

## Design choices

- **One project per site.** Each entry in `playwright.config.ts` owns its `testDir` and `baseURL` (or request headers for the API projects). Timeouts are longer where the host or the scenario needs it: Heroku cold starts, the shared Petstore demo, and the playground's 15-second client-side delay.
- **Page objects hold locators and actions; assertions stay in specs.** UI suites follow that split. Restful Booker, Petstore, and Practice Software Testing have no pages — helpers take an `APIRequestContext` instead.
- **Fixtures only where setup repeats.** Sauce Demo's `shop` fixture signs in as `standard_user` before inventory/checkout specs; login specs use a fixture that only opens the form. DemoQA fixtures open the target page and block ad routes on the shared context. Restful Booker's `bookings` fixture records ids the spec created and deletes them after the test. Petstore's `pets` fixture does the same, and a 404 on cleanup counts as already gone. Practice Software Testing's `productPage` fixture reads the first product page so a spec can pick a real id. That project only sends GETs.
- **`@smoke` tags** mark a thin cross-project slice (`npm run test:smoke` / `--grep @smoke`). They are not a separate CI job.
- **`@mobile` tags** mark the phone subset. See [Mobile emulation](#mobile-emulation).
- **API vs UI.** Restful Booker, Petstore, and Practice Software Testing are request-only so the portfolio shows both browser automation and HTTP checks without mixing them in one project.
- **CI.** GitHub Actions (`.github/workflows/playwright.yml`) typechecks, runs the triage unit tests, and runs `npx playwright test` on pull requests and pushes to `main`. Chromium only, two workers, retries twice on CI, uploads the HTML report when Playwright fails. After Playwright, a triage step reads the JSON report. That step is `continue-on-error`, so a missing report or a model error stays in the log. The same job runs the mobile projects; they use Chromium too.

## Mobile emulation

`mobile-iphone-<site>` and `mobile-pixel-<site>` emulate a phone in Chromium. This is not a native app, not Appium, and not WebKit. `devices['iPhone 13']` would launch WebKit; the project sets `defaultBrowserType` and `browserName` to `chromium`, and keeps that preset's viewport, user agent, touch, and `isMobile`. `devices['Pixel 7']` already uses Chromium. CI still installs Chromium only (`npx playwright install --with-deps chromium`).

Each site keeps its own `baseURL`, same as the desktop projects. Sauce Demo and The Internet each get an iPhone project and a Pixel project. `grep: /@mobile/` limits them to tests tagged `@mobile`. Desktop projects have no such filter and still run every spec in their folder.

The tag is on `tests/saucedemo/login.spec.ts`, `tests/saucedemo/inventory.spec.ts`, `tests/saucedemo/menu.spec.ts`, `tests/the-internet/checkboxes.spec.ts`, and `tests/the-internet/dropdown.spec.ts`. Login, inventory, checkboxes, and dropdown are short forms and lists. The rest of the UI suite stays on desktop so CI does not run every spec on two extra screen sizes. The Sauce Demo standard-user login test is also `@smoke`, so `npm run test:smoke` runs that one test on desktop and on both phone projects.

The burger menu is the Sauce Demo navigation on a small viewport. `tests/saucedemo/menu.spec.ts` is that mobile-specific case and is tagged `@mobile`. The desktop saucedemo project runs it as well, because every spec in `tests/saucedemo` runs there.

```bash
npx playwright test --project=mobile-iphone-saucedemo
npx playwright test --project=mobile-pixel-saucedemo
npx playwright test --project=mobile-iphone-the-internet
npx playwright test --project=mobile-pixel-the-internet
npm run test:mobile
```

`npx playwright test` runs the desktop projects and these four in the existing CI job.

## Demo accounts

**Swag Labs.** Password for every user is `secret_sauce`. The login page lists them.

| Username | In this suite |
| --- | --- |
| `standard_user` | signed-in flows |
| `locked_out_user` | login failure |
| `problem_user`, `performance_glitch_user`, `error_user`, `visual_user` | not used. They break images, timing, specific buttons, or layout on purpose |

**The Internet form authentication.** `tomsmith` / `SuperSecretPassword!`, printed on the login page.

**The Internet basic auth.** `admin` / `admin`, printed next to the Basic Auth link on the home page.

**Restful Booker auth.** Defaults to the published `admin` / `password123`. Override with `BOOKER_USERNAME` / `BOOKER_PASSWORD` if needed.

**Swagger Petstore.** No login. The pet calls in this suite do not send an api key.

**Practice Software Testing.** No login. The catalog checks send GET requests only.

**DemoQA.** No login. Specs use invented student, table-record, and text-box data in `src/demoqa/catalog.ts`.

**UI Testing Playground.** No login.

## Run

Node.js 22 or newer.

```bash
npm install
npx playwright install --with-deps chromium
npx playwright test
```

Per project (or use the npm scripts):

```bash
npx playwright test --project=saucedemo
npx playwright test --project=the-internet
npx playwright test --project=restful-booker
npx playwright test --project=petstore
npx playwright test --project=practice-api
npx playwright test --project=demoqa
npx playwright test --project=uitestingplayground
npx playwright test --project=mobile-iphone-saucedemo
npx playwright test --project=mobile-pixel-saucedemo
npx playwright test --project=mobile-iphone-the-internet
npx playwright test --project=mobile-pixel-the-internet
# same via:
npm run test:saucedemo
npm run test:the-internet
npm run test:restful-booker
npm run test:petstore
npm run test:practice-api
npm run test:demoqa
npm run test:uitestingplayground
npm run test:mobile
```

Smoke and report:

```bash
npm run test:smoke
npx playwright test --grep @smoke
npx playwright show-report
```

Single file example: `npx playwright test tests/saucedemo/checkout.spec.ts`.

On failure, Playwright keeps a screenshot. A trace is kept on the first retry (`npx playwright show-trace <trace.zip>`).

## Failure triage

`npm run triage` reads Playwright's JSON report (`test-results/results.json`) and writes `triage-summary.md`. It keeps failed tests and tests that passed on retry, then suggests a label for each one: `flaky`, `product bug`, or `test bug`.

Rules run first. A pass on retry is flaky. A locator timeout or a strict-mode violation is a test bug. An HTTP 5xx response, or a wrong value returned by the app, is a product bug. When `OPENAI_API_KEY` is set, a model suggests labels for whatever the rules leave open. Labels are suggestions. The sample report, the rules, and the fake-model tests are in [`triage/README.md`](triage/README.md).

```bash
npm run triage
npm run test:triage
```

## Layout

```
playwright.config.ts     one Playwright project per site, plus phone projects for @mobile
triage/                   failure triage agent, sample report, unit tests
src/saucedemo/           page objects, catalog, signed-in fixture
src/the-internet/        page objects and published demo credentials
src/restful-booker/      booking types, sample payload, request client, cleanup fixture
src/petstore/            pet types, sample payload, request client, cleanup fixture
src/practice-api/        catalog types, request client, product-page fixture
src/demoqa/              page objects, catalog, ad blocking, fixtures
src/uitestingplayground/ page objects for locator and sync challenges
tests/saucedemo/
tests/the-internet/
tests/restful-booker/
tests/petstore/
tests/practice-api/
tests/demoqa/
tests/uitestingplayground/
```

Swag Labs exposes `data-test` (set as Playwright's `testIdAttribute`). Where a control has an accessible name — Login, Sort products, Add to cart — the page object uses that instead. The Internet pages are plain HTML, so those objects use labels and roles. DemoQA often needs ids and label-for clicks because of how the form is marked up. The plain Buttons control has a generated id, so that page object uses the accessible name Click Me. The Dynamic Properties paragraph also gets a generated id after load, so that page object matches the visible text.

## Adding a site

1. Add `src/<site>/` and `tests/<site>/`.
2. Register a project in `playwright.config.ts` with that `testDir` and `baseURL` (or request `use` for an API-only suite).
3. Keep accounts next to the page objects or client, and only accounts the practice site publishes.
4. Add an npm script if you want a one-liner for that project.

## CI

[`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) typechecks, runs `npm run test:triage`, and runs `npx playwright test` on pull requests and on pushes to `main`. Chromium only, two workers. That command includes the mobile projects. They use Chromium, so the install step stays `npx playwright install --with-deps chromium`. The triage unit tests use a fake model. After Playwright, `npm run triage` runs with `if: always()` and `continue-on-error`. It calls a model only when the `OPENAI_API_KEY` repository secret is set; otherwise it stays on the rules.
