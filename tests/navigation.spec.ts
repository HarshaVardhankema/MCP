import { test, expect } from '@playwright/test';

const BASE = 'https://rahulshettyacademy.com/seleniumPractise/#/';

test.describe('Navigation & UI Elements', () => {
  test('verify header links', async ({ page }) => {
    await page.goto(BASE);
    
    // Check Top Deals link
    const topDealsLink = page.locator('text=Top Deals');
    await expect(topDealsLink).toBeVisible();
    
    // Check Flight Booking link
    const flightBookingLink = page.locator('text=Flight Booking');
    await expect(flightBookingLink).toBeVisible();
    
    // Verify cart icon presence
    await expect(page.locator('.cart-icon')).toBeVisible();
  });

  test('verify cart info table', async ({ page }) => {
    await page.goto(BASE);
    
    const cartInfo = page.locator('.cart-info');
    await expect(cartInfo.locator('tr').nth(0)).toContainText('Items');
    await expect(cartInfo.locator('tr').nth(1)).toContainText('Price');
  });

  test('verify terms and conditions link', async ({ page }) => {
    await page.goto(BASE);
    
    // Add item and go to checkout
    await page.locator('.product').first().locator('button').click();
    await page.locator('.cart-icon').click();
    await page.locator('text=PROCEED TO CHECKOUT').click();
    await page.locator('text=Place Order').click();

    // Check terms link
    const termsLink = page.locator('text=Terms & Conditions');
    await expect(termsLink).toBeVisible();
    // Note: Could add navigation test but may need to handle new window
  });

  test('verify country dropdown options', async ({ page }) => {
    await page.goto(BASE);
    
    // Add item and navigate to country selection
    await page.locator('.product').first().locator('button').click();
    await page.locator('.cart-icon').click();
    await page.locator('text=PROCEED TO CHECKOUT').click();
    await page.locator('text=Place Order').click();

    // Verify dropdown has countries
    const countrySelect = page.locator('select');
    const options = await countrySelect.locator('option').count();
    expect(options).toBeGreaterThan(1);
    
    // Verify some specific countries exist
    await expect(page.locator('option', { hasText: 'India' })).toBeVisible();
    await expect(page.locator('option', { hasText: 'United States' })).toBeVisible();
  });
});