# Selenium Practise App — Comprehensive Test Plan

## Executive Summary

Application under test: https://rahulshettyacademy.com/seleniumPractise/#/

This document provides a structured, actionable test plan for the Selenium Practise demo shop (a small e-commerce site for vegetables/produce). The plan covers primary user journeys, functional test scenarios, edge cases, and acceptance criteria. Tests are written assuming manual or automated execution (Playwright/Selenium), and each scenario is self-contained so tests can run in any order from a fresh browser state.

Assumptions
- Tests start from a blank/fresh state (clear cookies/localStorage) unless a scenario says otherwise.
- The application is reachable at the supplied URL and uses client-side JS for search, cart, and promo behaviors.
- No authentication is required (site is a public guest shopping experience).
- Test environment should support modern browsers (Chromium, Firefox, WebKit) and mobile viewport emulation.

Audience: QA engineers, automation engineers, and developers for regression and acceptance testing.

Success criteria (overall)
- All critical shopping flows (search, add to cart, apply promo, checkout) work end-to-end.
- Input validation and error states behave as expected and are communicated to users.
- Cart and checkout UX is resilient to common edge cases (empty cart, network hiccups, promo limits).

## Test Matrix (recommended)
- Browsers: Chromium (Chrome), Firefox, WebKit (Safari)
- Viewports: Desktop (1366x768), Tablet (768x1024), Mobile (375x812)
- Network: Good (100/100), Slow (3G), Offline (for validation of graceful errors)
- Locales: en-US (primary); additional locales if supported

## Primary User Journeys
1. Discover products (search / browse categories)
2. Add products to cart (single and multiple quantities)
3. Update cart and remove items
4. Apply promotional code and verify discounts
5. Checkout and confirm order
6. Cart persistence across navigation/refresh

## Test Data
- Product names: Tomato, Cucumber, Capsicum, Potato (use search strings like "Tomato", partials like "Tom", or misspellings to test fuzzy search)
- Quantities: 1, 2, 99 (boundary)
- Promo codes: VALID_PROMO (replace with actual on-site promo if known), INVALIDPROMO

---

## Scenarios
Each scenario contains: Title, Assumptions, Steps, Expected Results, Success Criteria, Failure Conditions.

### 1. Search and add single product (Happy path)
Assumptions: Fresh state, network available

Steps:
1. Open the home page.
2. Enter "Tomato" into the search box.
3. Verify search results filter to matching products (cards visible).
4. Click "ADD TO CART" on the Tomato product card.
5. Click the cart icon and view cart contents.

Expected results:
- Search returns at least one product containing "Tomato".
- Product card shows name, price, and "ADD TO CART" button.
- After adding, cart icon reflects 1 item (badge or count).
- Cart contains Tomato with quantity 1 and correct price.

Success criteria: Cart shows Tomato with correct computed total.
Failure conditions: No matching products returned for exact match; cart count not updated; product quantity incorrect.

---

### 2. Update quantity and verify totals
Assumptions: Product(s) already added or start fresh and add a product first

Steps:
1. Add "Cucumber" to cart.
2. Open cart.
3. Increase quantity to 3 using UI controls (if present) or by adding same product multiple times.
4. Verify line item total equals unit price * quantity and grand total reflects sum of line items.

Expected results:
- Quantity updates to 3.
- Line total equals unit price * 3.
- Cart grand total matches sum of all line totals.

Success criteria: price calculations are correct and displayed.
Failure conditions: incorrect arithmetic, UI shows stale totals, rounding issues.

---

### 3. Remove item from cart
Assumptions: Cart has at least 2 distinct items

Steps:
1. Open cart with multiple items.
2. Remove one item using the remove/trash control.
3. Observe cart contents and totals.

Expected results:
- Removed item disappears.
- Remaining items persist and new total recalculates.

Success criteria: remove action updates UI and totals immediately.
Failure conditions: removed item still appears after refresh or totals not updated.

---

### 4. Apply valid promo code (Happy path)
Assumptions: Promo code exists on site; cart subtotal meets promo conditions

Steps:
1. Add products totaling above promo threshold (if any).
2. Open cart/checkout area.
3. Enter a known valid promo code and click Apply.
4. Observe success message and discounted total.

Expected results:
- Promo applied success message shown.
- Discount is reflected in totals (e.g., subtotal - discount = grand total).
- UI shows applied promo state.

Success criteria: Promo reduces total correctly.
Failure conditions: Promo rejected when valid; discount amount incorrect; promo can be applied multiple times erroneously.

---

### 5. Apply invalid promo code (Negative)
Assumptions: User is in cart/checkout

Steps:
1. Enter an invalid promo `"INVALIDPROMO"` and click Apply.

Expected results:
- Error message displayed (invalid promo / not applicable).
- Totals unchanged.

Success criteria: Graceful error messaging and no changes to totals.
Failure conditions: Silent failure, totals incorrectly altered, or UI crash.

---

### 6. Search returns no results (Edge case)
Assumptions: Fresh search

Steps:
1. Type a nonsense string like "zxqv123" in search box.
2. Observe results message or empty state.

Expected results:
- UI indicates no products found (empty state message or no product cards).
- No JavaScript errors in console.

Success criteria: Clear empty-state messaging.
Failure conditions: App crashes or displays unrelated results.

---

### 7. Proceed to Checkout and confirm order (End-to-end smoke)
Assumptions: Cart has at least one item

Steps:
1. Open cart and click "PROCEED TO CHECKOUT" (or equivalent).
2. Verify checkout page shows order summary and fields required (address, contact) if any.
3. Fill any minimal required info (if present) and attempt to place order.
4. Observe confirmation page/confirmation message.

Expected results:
- Checkout page accessible.
- Order confirmation displayed after placing order.
- Order summary matches cart contents and totals.

Success criteria: User can complete checkout flow and receive confirmation.
Failure conditions: Blocked by missing validation messages or inability to progress.

---

### 8. Cart persistence on page refresh and navigation
Assumptions: Cart items present

Steps:
1. Add 2 items to the cart.
2. Refresh the page.
3. Navigate away and back to the site (open in new tab) and verify cart state.

Expected results:
- Cart contents persist through page refresh or single-tab navigation (if design intends persistence via localStorage/cookies).

Success criteria: Items remain in cart per product design expectations.
Failure conditions: Cart resets unexpectedly, losing data.

---

### 9. Large quantity and stock handling (Boundary)
Assumptions: No server-side stock checks in demo; test UI behavior

Steps:
1. Set a very large quantity (e.g., 99) for an item.
2. Attempt to add/update the quantity.

Expected results:
- UI accepts reasonable high values or shows a validation message if there's a limit.
- Totals computed correctly, and page remains responsive.

Success criteria: No overflow, UI remains stable.
Failure conditions: UI breaks, negative totals, or JS errors.

---

### 10. Concurrency / multiple tabs (Edge)
Assumptions: Browser supports multiple tabs

Steps:
1. Add item A in tab 1.
2. In tab 2 (same session), add item B.
3. Return to tab 1 and refresh.

Expected results:
- Cart state merges or syncs consistently per application design; no data loss.

Success criteria: Predictable sync behavior.
Failure conditions: Conflicting carts, lost items.

---

### 11. Accessibility spot checks
Assumptions: Basic a11y testing (not exhaustive)

Steps:
1. Navigate the page using keyboard only (Tab, Enter, Space).
2. Ensure focus order is logical and interactive elements are reachable.
3. Verify color contrast for key elements (buttons, text on images).
4. Check that images have alt text.

Expected results:
- Keyboard accessibility for core flows (search, add to cart, apply promo, checkout).
- No missing critical alt text.

Success criteria: Core functionality usable without a mouse.
Failure conditions: Focus traps, inaccessible inputs, or unlabeled controls.

---

### 12. Network failure / retry behavior (Robustness)
Assumptions: The app may make client requests for promo validation or stock checks

Steps:
1. Simulate slow network or offline (browser devtools throttling).
2. Attempt to apply a promo or proceed to checkout.

Expected results:
- App shows loading states and appropriate error messaging on failure.
- No silent failures or stuck spinners.

Success criteria: Clear errors and ability to retry.
Failure conditions: Hung UI or unhelpful errors.

---

## Automation guidance (Playwright / Selenium)
- Prefer targeting elements by stable attributes or meaningful text (avoid brittle absolute CSS selectors).
- Seed tests with explicit waits for network/DOM stability, e.g., waitForSelector for product cards and totals.
- Add end-to-end smoke that runs in CI: open home page, search, add to cart, apply valid/invalid promo, and proceed to checkout.

Suggested test organization (Playwright):
- tests/smoke.spec.ts — critical happy paths
- tests/cart.spec.ts — cart operations and calculations
- tests/promo.spec.ts — promo code flows
- tests/edgecases.spec.ts — no-results, large-quantity, concurrency

Sample soft assertions to include in automation:
- No JS console errors during scenario
- Response times under threshold (e.g., search results appear under 2s)

## Prioritization
- P0 (blocker/critical): Add to cart, cart totals, checkout, promo application
- P1 (important): Search filtering, remove item, cart persistence
- P2 (nice-to-have): Concurrency, accessibility, network throttling

## Execution notes for testers
- Always start with a cleared browser state unless the test is explicitly validating persistence.
- Capture network logs and console output if failures occur to help triage.
- Keep test data (promo codes, product names) configurable in automation.

## Test Reporting / Artifacts
- For failed runs, attach: steps to reproduce, screenshots, browser console log, network HAR if available.
- Record video for flaky or intermittent failures.

---

## Appendix: Quick checklist (smoke)
- [ ] Can search and find product
- [ ] Can add item to cart and see count
- [ ] Can update quantity and totals reflect correctly
- [ ] Can remove item and totals update
- [ ] Can apply valid promo and see discount
- [ ] Invalid promo shows error
- [ ] Can proceed to checkout and see confirmation


---

## Completion notes
- File created in `tests/selenium_practise_test_plan.md`.
- I was unable to programmatically open the site to auto-discover UI elements (no browser automation available from this environment). The plan is based on the typical and known behavior of the referenced demo site. If you want, I can now:
  - Convert the highest-priority scenarios into Playwright test stubs in this repo, or
  - Run a guided, interactive mapping if you enable a browser/planner tool so I can inspect live DOM attributes and create selectors for automation.



