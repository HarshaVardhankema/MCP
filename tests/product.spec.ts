import { test, expect } from '@playwright/test';

const BASE = 'https://rahulshettyacademy.com/seleniumPractise/#/';

test.describe('Product List & Search', () => {
  test('verify search functionality', async ({ page }) => {
    await page.goto(BASE);
    const searchInput = page.locator('input.search-keyword');
    
    // Test partial search
    await searchInput.fill('to');
    await page.waitForTimeout(500); // wait for filter
    
    const products = page.locator('.product');
    const matches = await products.count();
    expect(matches).toBeGreaterThan(0);
    
    // Verify Tomato appears in results
    const productTitles = await page.locator('.product h4').allTextContents();
    expect(productTitles.some(title => title.includes('Tomato'))).toBeTruthy();
  });

  test('verify product card elements', async ({ page }) => {
    await page.goto(BASE);
    const firstProduct = page.locator('.product').first();
    
    // Verify product card structure
    await expect(firstProduct.locator('h4')).toBeVisible(); // title
    await expect(firstProduct.locator('.product-price')).toBeVisible(); // price
    await expect(firstProduct.locator('button')).toHaveText('ADD TO CART');
    
    // Verify quantity controls
    await expect(firstProduct.locator('.increment')).toBeVisible(); // + button
    await expect(firstProduct.locator('.decrement')).toBeVisible(); // - button
    await expect(firstProduct.locator('.quantity')).toBeVisible(); // quantity input
  });

  test('verify quantity increment/decrement', async ({ page }) => {
    await page.goto(BASE);
    const firstProduct = page.locator('.product').first();
    
    // Get quantity input
    const quantityInput = firstProduct.locator('.quantity');
    
    // Click + button twice
    await firstProduct.locator('.increment').click();
    await firstProduct.locator('.increment').click();
    
    // Verify quantity is 3 (default 1 + 2 clicks)
    await expect(quantityInput).toHaveValue('3');
    
    // Click - button once
    await firstProduct.locator('.decrement').click();
    
    // Verify quantity is 2
    await expect(quantityInput).toHaveValue('2');
  });
});