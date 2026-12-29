# Testing

How the browser tests are written. A convention comes from the guidance it links, unless it
is marked ours.

## Tests check what a visitor sees

- **Rule:** a test checks what shows on the page. Class names are not tested
- **Example:** [tests/home.spec.ts](../../tests/home.spec.ts) expects the heading to be visible
- **Why:** a restyle should not break a test, and a missing heading should
- **Guidance:** [Test user-visible behavior](https://playwright.dev/docs/best-practices#test-user-visible-behavior)

## Elements are found by role and name

- **Rule:** use `getByRole` with the name a visitor would know the element by
- **Example:** [tests/home.spec.ts](../../tests/home.spec.ts) finds the `Hello World` heading
  inside `main`
- **Why:** it is how people and assistive technology find things, so the test also fails if
  the heading or landmark is lost
- **Guidance:** [Locate by role](https://playwright.dev/docs/locators#locate-by-role)

## Tests run against the built app (ours)

- **Rule:** tests open the production build, not the dev server
- **Example:** [tests/home.spec.ts](../../tests/home.spec.ts) opens `/`, which
  [playwright.config.ts](../../playwright.config.ts) serves with `vite preview`
- **Why:** the build is what visitors get, and it can break when the dev server works
- **Guidance:** [Web server](https://playwright.dev/docs/test-webserver) covers the setup

## A test file is named after its page (ours)

- **Rule:** the tests for a page live in `tests/<page>.spec.ts`
- **Example:** [tests/home.spec.ts](../../tests/home.spec.ts) tests the home page
- **Why:** it is quick to find the tests for a page, or see that it has none
- **Guidance:** none, this is a local choice
