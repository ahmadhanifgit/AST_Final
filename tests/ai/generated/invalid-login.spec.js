// spec: specs/automation-exercise-test-plan.md
// seed: tests/seed.spec.js

const { test, expect } = require('@playwright/test');
const { blockAds } = require('../../../utils/blockAds');

test.describe('Invalid login', () => {
  test('AI-GEN-002: Verify invalid login', { tag: ['@ai', '@generated', '@comparison'] }, async ({ page }) => {
    await blockAds(page);
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // 1. Click "Signup / Login" in the header
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();

    // 2. Enter an unregistered email and a wrong password, then click "Login"
    const loginForm = page.locator('form').filter({ hasText: 'Login' });
    await loginForm.getByPlaceholder('Email Address').fill('student@example.com');
    await loginForm.getByPlaceholder('Password').fill('wrong-password');
    await loginForm.getByRole('button', { name: 'Login' }).click();

    // 3. Check that the login is rejected
    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByText('Logged in as')).toHaveCount(0);
  });
});
