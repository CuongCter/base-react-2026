import { expect, test } from '@playwright/test'

import { login, loginAs } from './helpers'

test.describe('authentication', () => {
  test('redirects guests to login and back after signing in', async ({ page }) => {
    await page.goto('/users?page=2')

    await expect(page).toHaveURL(/\/login\?redirect=/)
    await login(page, 'admin@example.com')

    await expect(page).toHaveURL(/\/users\?page=2$/)
    await expect(page.getByRole('heading', { name: 'Users', level: 1 })).toBeVisible()
  })

  test('shows an error for wrong credentials', async ({ page }) => {
    await page.goto('/login')
    await login(page, 'admin@example.com', 'nope')

    await expect(page.getByText('Incorrect email or password')).toBeVisible()
    await expect(page).toHaveURL(/\/login/)
  })

  test('keeps the session after a reload (refresh token)', async ({ page }) => {
    await loginAs(page, 'admin', '/dashboard')
    await expect(page.getByRole('heading', { name: /Welcome, Demo Admin/ })).toBeVisible()

    await page.reload()

    await expect(page).toHaveURL(/\/dashboard/)
    await expect(page.getByRole('heading', { name: /Welcome, Demo Admin/ })).toBeVisible()
  })

  test('logs out', async ({ page }) => {
    await loginAs(page, 'viewer', '/dashboard')

    await page.getByTestId('user-menu-trigger').click()
    await page.getByRole('menuitem', { name: 'Log out' }).click()

    // Explicit logout: no ?redirect= back to the previous page
    await expect(page).toHaveURL(/\/login$/)
    await expect(page.getByText('You have been signed out')).toBeVisible()
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/\/login/)
  })
})
