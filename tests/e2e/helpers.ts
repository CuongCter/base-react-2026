import { expect, type Page } from '@playwright/test'

export const PASSWORD = 'Password@123'

export async function login(page: Page, email: string, password = PASSWORD) {
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

export async function loginAs(page: Page, role: 'admin' | 'editor' | 'viewer', path = '/users') {
  await page.goto(path)
  await expect(page).toHaveURL(/\/login/)
  await login(page, `${role}@example.com`)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
}
