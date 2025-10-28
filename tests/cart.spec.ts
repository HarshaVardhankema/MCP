import { test, expect } from '@playwright/test';

const BASE = 'https://rahulshettyacademy.com/seleniumPractise/#/';

test.describe('Cart Operations', () => {
  test('add single product to cart', async ({ page }) => {
    await page.goto(BASE);
    
    // Add first product
    const firstProduct = page.locator('.product').first();
    const productName = await firstProduct.locator('h4').textContent();
    const productPrice = await firstProduct.locator('.product-price').textContent();
    
    await firstProduct.locator('button').click();
    
    // Verify cart icon updates
    const cartCount = page.locator('.cart-info table tr:first-child td:last-child');
    await expect(cartCount).toContainText('1');
    
    // Open cart and verify product
    await page.locator('.cart-icon').click();
    const cartProduct = page.locator('.cart-preview .product-info');
    await expect(cartProduct).toContainText(productName);
  });

  test('add multiple products and verify cart total', async ({ page }) => {
    await page.goto(BASE);
    
    // Add first two products
    const products = page.locator('.product').first().nth(1);
    await products.locator('button').click();
    
    // Get expected total
    const prices = await page.locator('.product-price').allTextContents();
    const expectedTotal = prices.slice(0, 2)
      .map(p => parseInt(p.replace('₹', '').trim()))
      .reduce((a, b) => a + b, 0);
    
    // Verify cart total
    const cartTotal = page.locator('.cart-info table tr:last-child td:last-child');
    await expect(cartTotal).toContainText(expectedTotal.toString());
  });

  test('remove product from cart', async ({ page }) => {
    await page.goto(BASE);
    
    // Add product
    await page.locator('.product').first().locator('button').click();
    
    // Open cart
    await page.locator('.cart-icon').click();
    
    // Get initial count
    const initialCount = await page.locator('.cart-info td:last-child').textContent();
    
    // Remove product
    await page.locator('.cart-preview .product-remove').click();
    
    // Verify cart is empty
    const finalCount = await page.locator('.cart-info td:last-child').textContent();
    expect(parseInt(finalCount)).toBeLessThan(parseInt(initialCount));
  });
});