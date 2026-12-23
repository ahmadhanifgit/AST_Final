import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 720,
    width: 1280
  }
});

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.goto('https://automationexercise.com/#google_vignette');
  await page.locator('iframe[name="aswift_3"]').contentFrame().locator('#ad_position_box').click();
  await page.getByRole('link', { name: ' Products' }).click();
  await page.getByRole('heading', { name: 'Category' }).click();
  await page.getByRole('heading', { name: 'Category' }).click();
  await page.getByText('Rs. 400 Men Tshirt Add to cart').click();
  await page.getByRole('link', { name: ' View Product' }).nth(1).click();
  await page.getByRole('button', { name: ' Add to cart' }).click();
  await page.getByRole('button', { name: ' Add to cart' }).click();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await page.getByRole('link', { name: ' Cart' }).click();
  await page.getByText('Proceed To Checkout').click();
  await page.getByRole('button', { name: 'Continue On Cart' }).click();
  await page.getByRole('link', { name: ' Home' }).click();
  await page.getByRole('link', { name: ' Products' }).click();
  await page.getByRole('textbox', { name: 'Search Product' }).click();
});