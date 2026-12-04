import { expect, test } from '@playwright/test'

import { loginAs } from './helpers'

test.describe('users CRUD (admin)', () => {
  test('creates, finds, edits and deletes a user', async ({ page }) => {
    await loginAs(page, 'admin')
    const email = `e2e.${Date.now()}@example.com`

    // Create
    await page.getByRole('button', { name: 'Create user' }).click()
    const sheet = page.getByRole('dialog')
    await sheet.getByLabel('Name').fill('E2E Tester')
    await sheet.getByLabel('Email').fill(email)
    await sheet.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByText('User created')).toBeVisible()
    await expect(sheet).toBeHidden()

    // Search (synced to the URL)
    await page.getByPlaceholder('Search by name or email...').fill(email)
    await expect(page).toHaveURL(/q=/)
    const row = page.getByRole('row', { name: /E2E Tester/ })
    await expect(row).toBeVisible()

    // Edit
    await row.getByRole('button', { name: 'Open menu' }).click()
    await page.getByRole('menuitem', { name: 'Edit' }).click()
    await page.getByRole('dialog').getByLabel('Name').fill('E2E Renamed')
    await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click()
    await expect(page.getByText('User updated')).toBeVisible()
    await expect(page.getByRole('row', { name: /E2E Renamed/ })).toBeVisible()

    // Delete
    await page
      .getByRole('row', { name: /E2E Renamed/ })
      .getByRole('button', { name: 'Open menu' })
      .click()
    await page.getByRole('menuitem', { name: 'Delete' }).click()
    await page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click()
    await expect(page.getByText('User deleted')).toBeVisible()
    await expect(page.getByRole('row', { name: /E2E Renamed/ })).toBeHidden()
  })

  test('validates the form and rejects a duplicate email', async ({ page }) => {
    await loginAs(page, 'admin')

    await page.getByRole('button', { name: 'Create user' }).click()
    const sheet = page.getByRole('dialog')
    await sheet.getByRole('button', { name: 'Save' }).click()
    await expect(sheet.getByText('At least 2 characters')).toBeVisible()
    await expect(sheet.getByText('Invalid email address')).toBeVisible()

    await sheet.getByLabel('Name').fill('Duplicate')
    await sheet.getByLabel('Email').fill('viewer@example.com')
    await sheet.getByRole('button', { name: 'Save' }).click()
    await expect(sheet.getByText('This email is already in use')).toBeVisible()
  })

  test('paginates and sorts through the URL', async ({ page }) => {
    await loginAs(page, 'admin')

    await page.getByRole('button', { name: 'Next page' }).click()
    await expect(page).toHaveURL(/page=2/)
    await expect(page.getByText('Page 2 of 6')).toBeVisible()

    await page.getByRole('button', { name: 'Name' }).click()
    await expect(page).toHaveURL(/sortBy=name/)
    await expect(page).not.toHaveURL(/page=2/)
  })
})

test.describe('permissions', () => {
  test('viewer can read but not modify users', async ({ page }) => {
    await loginAs(page, 'viewer')

    await expect(page.getByRole('row')).not.toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Create user' })).toBeHidden()
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveCount(0)
  })

  test('editor can edit but not delete', async ({ page }) => {
    await loginAs(page, 'editor')

    await page.getByRole('button', { name: 'Open menu' }).first().click()
    await expect(page.getByRole('menuitem', { name: 'Edit' })).toBeVisible()
    await expect(page.getByRole('menuitem', { name: 'Delete' })).toHaveCount(0)
  })
})
