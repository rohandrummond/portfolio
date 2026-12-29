import { expect, test } from '@playwright/test'

test('shows the Hello World heading', async ({ page }) => {
  await page.goto('/')

  const heading = page
    .getByRole('main')
    .getByRole('heading', { level: 1, name: 'Hello World', exact: true })

  await expect(heading).toBeVisible()
})
