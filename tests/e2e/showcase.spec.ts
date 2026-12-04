import { expect, test } from '@playwright/test'

import { loginAs } from './helpers'

test.describe('component showcase', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] })

  test('browses components, previews demos and copies code', async ({ page }) => {
    await loginAs(page, 'viewer', '/dashboard')

    await page.getByRole('link', { name: 'Components' }).click()
    await expect(page.getByRole('heading', { name: 'Components', level: 1 })).toBeVisible()

    await page
      .getByRole('main')
      .getByRole('link', { name: /^Button shadcn\/ui/ })
      .click()
    await expect(page).toHaveURL(/\/components\/button$/)
    await expect(page.getByRole('heading', { name: 'Button', level: 1 })).toBeVisible()
    // Dynamic breadcrumb from the route loader
    await expect(page.getByRole('navigation', { name: 'breadcrumb' })).toContainText('Button')

    // Live preview
    const variants = page.getByRole('region', { name: 'Biến thể' })
    await expect(variants.getByRole('button', { name: 'Destructive' })).toBeVisible()

    // Source code of the same demo file, highlighted
    await variants.getByRole('tab', { name: 'Code' }).click()
    await expect(variants.locator('.code-block .shiki')).toContainText(
      "import { Button } from '@/components/ui/button'",
    )
    await variants.getByRole('button', { name: 'Copy code' }).click()
    await expect(variants.getByRole('button', { name: 'Copied' })).toBeVisible()
    // String expression: tests/e2e is type-checked without the DOM lib
    expect(await page.evaluate<string>('navigator.clipboard.readText()')).toContain(
      'export default function ButtonVariantsDemo',
    )

    // Next page link
    await page.getByRole('link', { name: 'Field & Form' }).last().click()
    await expect(page).toHaveURL(/\/components\/field$/)
  })

  test('filters the component list', async ({ page }) => {
    await loginAs(page, 'admin', '/components')

    const nav = page.getByRole('navigation', { name: 'Components' })
    await nav.getByPlaceholder('Search components...').fill('dia')
    await expect(nav.getByRole('link')).toHaveText(['Dialog', 'Alert Dialog'])
  })

  test('shows 404 for an unknown component', async ({ page }) => {
    await loginAs(page, 'admin', '/components/nope')
    await expect(page.getByRole('heading', { name: 'Page not found', level: 1 })).toBeVisible()
  })
})
