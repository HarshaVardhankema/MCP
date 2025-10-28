import { test, expect } from '@playwright/test';

const BASE = 'https://rahulshettyacademy.com/seleniumPractise/#/';

test.describe('Checkout Process', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE);
    // Add a product to cart to enable checkout
    await page.locator('.product').first().locator('button').click();
    await page.locator('.cart-icon').click();
    await page.locator('text=PROCEED TO CHECKOUT').click();
  });

  test('apply valid promo code', async ({ page }) => {
    // Get initial total
    const initialTotal = await page.locator('span.totAmt').textContent();
    expect(initialTotal).toBeTruthy();
    const total = parseFloat(initialTotal || '0');

    // Apply promo code
    await page.locator('input.promoCode').fill('rahulshettyacademy');
    await page.locator('.promoBtn').click();

    // Wait for promo to be applied
    await expect(page.locator('.promoInfo')).toBeVisible({ timeout: 10000 });
    
    // Verify discounted amount
    const discountedTotal = await page.locator('span.discountAmt').textContent();
    expect(discountedTotal).toBeTruthy();
    const discounted = parseFloat(discountedTotal || '0');
    expect(discounted).toBeLessThan(total);
  });

  test('complete order with country selection', async ({ page }) => {
    // Click Place Order
    await page.locator('text=Place Order').click();

    // Select country
    await page.locator('select').selectOption('India');

    // Accept terms
    await page.locator('input[type="checkbox"]').click();

    // Complete order
    await page.locator('text=Proceed').click();

    // Verify success message
    await expect(page.locator('text=successfully')).toBeVisible();
  });

  test('attempt checkout with empty cart', async ({ page }) => {
    // Start fresh
    await page.goto(BASE);
    
    // Try to proceed with empty cart
    await page.locator('.cart-icon').click();
    const proceedBtn = page.locator('text=PROCEED TO CHECKOUT');
    
    // Verify button is disabled or not present
    const isEnabled = await proceedBtn.isEnabled();
    expect(isEnabled).toBeFalsy();
  });
});