import { test, expect } from '@playwright/test';

const BASE = 'https://rahulshettyacademy.com/seleniumPractise/#/';

test.describe('Selenium Practise — Smoke', () => {
  test('search -> add to cart -> apply promo -> proceed to checkout', async ({ page }) => {
    // 1. Open home page
    await page.goto(BASE);

    // 2. Search for a product (use partial string to return results)
    const searchInput = page.locator('input.search-keyword');
    await searchInput.fill('tomato');

    // Wait for product cards to appear
    const products = page.locator('.product');
    const productCount = await products.count();
    expect(productCount).toBeGreaterThan(0);

    // 3. Add the first matching product to cart
    const firstProduct = products.first();
    await firstProduct.locator('text=ADD TO CART').click();

    // 4. Open the cart preview and proceed to checkout
    await page.locator('.cart-icon').click();
    await page.locator('text=PROCEED TO CHECKOUT').click();

    // 5. Wait for checkout page to load: verify at least one cart item is present
    const cartRows = page.locator('tr'); // cart table rows (includes header/footer) - we'll ensure more than 1
    const rowsCount = await cartRows.count();
    expect(rowsCount).toBeGreaterThan(1);

    // 6. Capture subtotal before promo (if selector exists)
    const subTotalLocator = page.locator('span.totAmt');
    let subtotal = 0;
    if (await subTotalLocator.count() > 0) {
      const txt = (await subTotalLocator.first().innerText()).trim();
      subtotal = Number(txt);
      expect(subtotal).toBeGreaterThan(0);
    }

    // 7. Apply promo code (common demo code) and assert discount applied
    const promoInput = page.locator('input.promoCode');
    const promoBtn = page.locator('.promoBtn');
    const promoInfo = page.locator('.promoInfo');

    await promoInput.fill('rahulshettyacademy');
    await promoBtn.click();

    // Wait for promo confirmation (text appears)
    await expect(promoInfo).toBeVisible({ timeout: 5000 });
    await expect(promoInfo).toHaveText(/Code applied|Code applied successfully|Promo applied|Applied/i);

    // 8. Verify discounted total is less than subtotal (if both present)
    const discountLocator = page.locator('span.discountAmt');
    if ((await discountLocator.count()) > 0 && subtotal > 0) {
      const discountText = (await discountLocator.innerText()).trim();
      const discounted = Number(discountText);
      expect(discounted).toBeLessThan(subtotal);
    }

    // 9. Final sanity: click Place Order if present (not required — demo may not have full flow)
    const placeOrder = page.locator('text=Place Order');
    if (await placeOrder.count() > 0) {
      await placeOrder.first().click();
      // simple check: some checkout token or country selection appears
      await expect(page.locator('select')).toBeVisible({ timeout: 3000 });
    }
  });
});
