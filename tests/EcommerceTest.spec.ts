import { test } from '@playwright/test';
import { Customer, EcommercePage } from "../src/pages/EcommercePage";

// Public practice account; check it still matches what the login page shows.
const USER = { email: 'test@qabrains.com', password: 'Password123' };
const CUSTOMER: Customer = { firstName: 'Tasmin', lastName: 'Tahsin', zip: '1207' };
// How many products TC03 adds to the cart.
const PRODUCT_COUNT = 3;
test.use({ viewport: { width: 1440, height: 900 } });

test.describe('QA Brains e-commerce', () => {
  let shop: EcommercePage;

  // Steps shared by both test cases.
  test.beforeEach(async ({ page }) => {
    test.setTimeout(90_000);
    shop = new EcommercePage(page);
    await shop.openHomepage();
    await shop.navigateToEcommerceSite();
    await shop.clickVisitDemoSite();
    await shop.loginIfRequired(USER.email, USER.password);
    await shop.addFirstProductToCart();
  });

  test('TC01: add to cart and complete checkout', async () => {
    await shop.openCart();
    await shop.verifyCartHasProduct();
    await shop.clickCheckout();
    await shop.fillInformation(USER.email, CUSTOMER);
    await shop.clickContinue();
    await shop.clickFinish();
    await shop.verifyOrderConfirmation();
  });

  test('TC02: remove product  from cart and continue shopping', async () => {
    await shop.openCart();
    await shop.verifyCartHasProduct();
    await shop.removeFromCart();
    await shop.continueShopping();
    await shop.verifyOnProductsPage();
  });

  test('TC03: add multiple products to cart', async () => {
    await shop.addProductsUntil(PRODUCT_COUNT); // beforeEach already added one
    await shop.openCart();
    await shop.verifyCartCount(PRODUCT_COUNT);
  });

  test('TC04: sort products by name in ascending order', async () => {
    await shop.sortBy(/a to z/i);
    await shop.verifySortedByNameAscending();
  });

  test('TC05: sort products by price from low to high', async () => {
    await shop.sortBy(/low to high/i);
    await shop.verifySortedByPriceAscending();
  });
});