# GreenKart Application - Test Plan

## Application Overview

GreenKart is a multi-functional e-commerce platform that combines:
- Grocery shopping (vegetables, fruits, nuts)
- Top deals section
- Flight booking integration

The application features:
- Product catalog with search and filtering
- Shopping cart functionality
- Promo code application
- Special deals section
- Flight booking with domestic and international options

## Test Scenarios

### 1. Product Catalog and Search

#### 1.1 Product Listing Verification
**Steps:**
1. Navigate to home page
2. Verify total product count (30 items)
3. Verify product card elements:
   - Product image
   - Product name
   - Price per unit
   - Quantity controls
   - Add to Cart button

**Expected Results:**
- All 30 products are displayed
- Each product card shows all required elements
- Prices match current price list

#### 1.2 Search Functionality
**Steps:**
1. Enter partial text in search box (e.g., "to")
2. Verify filtered results
3. Clear search
4. Enter full product name (e.g., "Tomato")
5. Test with invalid input

**Expected Results:**
- Partial search shows all matching products
- Exact search shows specific product
- Invalid search shows "no results"

### 2. Shopping Cart Operations

#### 2.1 Add to Cart Flow
**Steps:**
1. Click "+" button to increase quantity
2. Click "-" button to decrease quantity
3. Click "ADD TO CART" button
4. Verify cart icon update
5. Verify item count and total

**Expected Results:**
- Quantity controls work correctly
- Cart icon updates with item count
- Total price calculates correctly

#### 2.2 Cart Management
**Steps:**
1. Add multiple items to cart
2. Open cart preview
3. Verify items and quantities
4. Click "PROCEED TO CHECKOUT"
5. Verify cart page contents

**Expected Results:**
- Cart shows correct items and quantities
- Subtotal calculates correctly
- Navigation to checkout works

### 3. Checkout Process

#### 3.1 Promo Code Application
**Steps:**
1. Add items to cart
2. Proceed to checkout
3. Enter promo code "rahulshettyacademy"
4. Click Apply
5. Wait for confirmation
6. Verify discounted amount

**Expected Results:**
- Promo code accepts and applies
- Discount reflects in total
- Success message appears

#### 3.2 Order Placement
**Steps:**
1. Complete cart with items
2. Apply promo code
3. Click "Place Order"
4. Verify country selection dropdown
5. Complete order if available

**Expected Results:**
- Order placement page loads
- Country selection available
- Order completion possible

### 4. Top Deals Section

#### 4.1 Top Deals Navigation and Display
**Steps:**
1. Click "Top Deals" link
2. Verify table headers
3. Check pagination controls
4. Verify page size options (5/10/20)

**Expected Results:**
- Deals table loads correctly
- Pagination works
- Page size changes reflect

#### 4.2 Deals Table Functionality
**Steps:**
1. Test column sorting
2. Use search filter
3. Change page size
4. Navigate through pages
5. Verify discount prices

**Expected Results:**
- Sorting works on all columns
- Search filters correctly
- Page size changes work
- Discounted prices show correctly

### 5. Flight Booking Integration

#### 5.1 Basic Flight Search
**Steps:**
1. Navigate to flight booking
2. Select trip type (One Way/Round Trip)
3. Choose cities (BLR to DXB)
4. Select dates
5. Choose passengers
6. Click Search

**Expected Results:**
- All form elements work
- Date selection functions
- Passenger selection works
- Search initiates

#### 5.2 Special Categories and Options
**Steps:**
1. Select international destination
2. Verify disabled options
3. Test currency selection
4. Check special assistance
5. Verify family booking options

**Expected Results:**
- Domestic-only options disable for international
- Currency selection works
- Special assistance accessible
- Family booking options available

## Test Data Requirements

### Products
- List of all 30 products with prices
- Categories: Vegetables, Fruits, Nuts
- Multiple quantity selections

### Promo Codes
- Valid: "rahulshettyacademy"
- Invalid codes for negative testing

### Flight Booking
- Multiple city pairs
- Date combinations
- Passenger configurations
- Currency options

## Test Environment

**Base URL:** https://rahulshettyacademy.com/seleniumPractise/#/

### Browser Coverage
- Chrome (primary)
- Firefox
- Safari
- Edge

### Device Considerations
- Desktop
- Tablet
- Mobile

## Special Notes

1. **Performance Considerations**
   - Page load times
   - Cart updates
   - Promo code application response
   - Flight search response

2. **Error Handling**
   - Invalid inputs
   - Network issues
   - Session timeouts
   - Invalid promo codes

3. **Edge Cases**
   - Maximum cart quantity
   - Multiple promo code attempts
   - Rapid cart updates
   - Concurrent searches

## Automation Notes

1. **Key Selectors**
   ```typescript
   // Product selectors
   input.search-keyword
   .product
   .cart-icon
   button:text("ADD TO CART")
   
   // Cart selectors
   span.totAmt
   input.promoCode
   .promoBtn
   .promoInfo
   
   // Flight booking selectors
   #divpaxinfo
   #ctl00_mainContent_ddl_originStation1_CTXT
   ```

2. **Wait Conditions**
   - Product search results
   - Cart updates
   - Promo code application
   - Flight search results

3. **Test Data Management**
   - Product catalog maintenance
   - Price updates
   - Promo code management
   - Flight route updates

4. **Reporting Requirements**
   - Test execution summary
   - Screenshot capture on failure
   - Console error logging
   - Network request logging