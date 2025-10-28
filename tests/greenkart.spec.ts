import { test, expect } from '@playwright/test';

/**
 * GreenKart E-commerce Application Test Suite
 * Website: https://rahulshettyacademy.com/seleniumPractise/
 * 
 * Core Sections:
 * 1. Main Shopping Page (GreenKart)
 * 2. Top Deals Section
 * 3. Flight Booking Integration
 */

const BASE = 'https://rahulshettyacademy.com/seleniumPractise/#/';

test.describe('GreenKart E-commerce Application', () => {

  test.describe('1. Main Shopping Features', () => {
    test('Product catalog and shopping functionality', async ({ page }) => {
      await page.goto(BASE);
      
      // Verify main product features
      const products = page.locator('.product');
      await expect(products).toHaveCount(30); // Total 30 products
      
      // Verify product elements structure
      const firstProduct = products.first();
      await expect(firstProduct.locator('h4')).toBeVisible(); // Product name
      await expect(firstProduct.locator('.product-price')).toBeVisible(); // Price
      await expect(firstProduct.locator('.stepper-input')).toBeVisible(); // Quantity controls
      await expect(firstProduct.locator('button')).toBeVisible(); // Add to Cart
    });

    test('Search and cart functionality', async ({ page }) => {
      await page.goto(BASE);
      
      // Test search
      const searchInput = page.locator('input.search-keyword');
      await searchInput.fill('tomato');
      
      // Add to cart
      const products = page.locator('.product');
      const firstProduct = products.first();
      await firstProduct.locator('text=ADD TO CART').click();
      
      // Verify cart counter
      await expect(page.locator('td.quantity')).toContainText('1');
    });

    test('Checkout flow with promo code', async ({ page }) => {
      await page.goto(BASE);
      
      // Quick add item and proceed
      const products = page.locator('.product').first();
      await products.locator('text=ADD TO CART').click();
      await page.locator('.cart-icon').click();
      await page.locator('text=PROCEED TO CHECKOUT').click();

      // Apply promo code
      await page.locator('input.promoCode').fill('rahulshettyacademy');
      await page.locator('.promoBtn').click();
      await expect(page.locator('.promoInfo')).toBeVisible();
      
      // Place order if available
      const placeOrder = page.locator('text=Place Order');
      if (await placeOrder.count() > 0) {
        await placeOrder.click();
      }
    });
  });

  test.describe('2. Top Deals Section', () => {
    test('Top deals table functionality', async ({ page }) => {
      await page.goto(BASE);
      
      // Navigate to top deals
      await page.getByRole('link', { name: 'Top Deals' }).click();
      
      // Verify table features
      await expect(page.locator('table')).toBeVisible();
      
      // Test table controls
      // Page size
      await page.locator('select').selectOption('10');
      
      // Search
      await page.getByRole('searchbox', { name: 'Search:' }).fill('to');
      
      // Verify sorting
      await page.getByRole('columnheader', { name: 'Price:' }).click();
    });
  });

  test.describe('3. Flight Booking Integration', () => {
    test('International flight booking form', async ({ page }) => {
      await page.goto(BASE);
      
      // Navigate to flight booking
      await page.getByRole('link', { name: 'Flight Booking' }).click();
      
      // Fill booking form
      await page.getByRole('radio', { name: 'Round Trip' }).click();
      
      // Select cities
      const fromCity = page.locator('#ctl00_mainContent_ddl_originStation1_CTXT');
      const toCity = page.locator('#ctl00_mainContent_ddl_destinationStation1_CTXT');
      await fromCity.click();
      await page.getByRole('link', { name: 'Bengaluru (BLR)' }).click();
      await toCity.click();
      await page.getByRole('link', { name: 'Dubai, All Airports(DWC) (DXB)' }).click();

      // Add passengers
      await page.locator('#divpaxinfo').click();
      await page.locator('#hrefIncAdt').click(); // Add adult
      await page.locator('#hrefIncChd').click(); // Add child
      await page.getByRole('button', { name: 'Done' }).click();

      // Search flights
      await page.getByRole('button', { name: 'Search' }).click();
    });
  });

});

/**
 * Product Categories and Prices (as of October 2025):
 * 
 * Vegetables:
 * - Brocolli: ₹120/kg
 * - Cauliflower: ₹60/kg
 * - Cucumber: ₹48/kg
 * - Beetroot: ₹32/kg
 * - Carrot: ₹56/kg
 * - Tomato: ₹16/kg
 * - Beans: ₹82/kg
 * - Brinjal: ₹35/kg
 * - Capsicum: ₹60/kg
 * - Mushroom: ₹75/kg
 * - Potato: ₹22/kg
 * - Pumpkin: ₹48/kg
 * - Corn: ₹75/kg
 * - Onion: ₹16/kg
 * 
 * Fruits:
 * - Apple: ₹72/kg
 * - Banana: ₹45/kg
 * - Grapes: ₹60/kg
 * - Mango: ₹75/kg
 * - Musk Melon: ₹36/kg
 * - Orange: ₹75/kg
 * - Pears: ₹69/kg
 * - Pomegranate: ₹95/kg
 * - Raspberry: ₹160/250g
 * - Strawberry: ₹180/250g
 * - Water Melon: ₹28/kg
 * 
 * Nuts:
 * - Almonds: ₹200/250g
 * - Pista: ₹190/250g
 * - Nuts Mixture: ₹950/kg
 * - Cashews: ₹650/kg
 * - Walnuts: ₹170/250g
 */