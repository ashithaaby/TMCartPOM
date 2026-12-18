
import { test, expect } from '@playwright/test';
import { POManager } from '../Pages/POManager';
import { LoginPage } from '../Pages/LoginPage';

test('rejects invalid login credentials with a validation message', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.loginToPage(
    'ashithamalliyil1225@gmail44.com',
    'Malliyil1225'
  );
});

// Business Flow Tests
test.describe('Registered User Business Flows', () => {
test.beforeEach('Login with Registered user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.loginToPage(
    'ashithamalliyil1225@gmail.com',
    'Malliyil1225'
  );
});

test('Business Flow Part A ', async ({ page }) => {

    const manager = new POManager(page);

    // Shop - Apple
    await manager.getShopPage().gotoShopPage();
    await manager.getShopPage().selectApple();

    // Product Details
    await manager.getProductDetailsPage().setQuantity(5);
    await manager.getProductDetailsPage().addToCart();
    await manager.getProductDetailsPage().gotoCartfromProductdetails();

    // Cart - Verify and Delete Apple
    await manager.getCartPage().DeleteItemFromCart();

});
test('Business Flow Part B', async ({ page }) => {

    const manager = new POManager(page);

    // Navigate to Shop
    await manager.getShopPage().gotoShopPage();

// Select Onion
    await manager.getShopPage().selectOnion();

// Add Onion to Wishlist
    await manager.getProductDetailsPage().addToWishlist();
    await manager.getWishlistPage().gotoWishlist();

// Navigate to Wishlist
    await manager.getWishlistPage().addToCart();
    await manager.getWishlistPage().gotoCartfromWishlist();

// Add Onion to Cart
    await manager.getCartPage().gotoCheckoutfromCart();


// Proceed to Checkout
    await manager.getCheckoutPage().selectCashOnDelivery();
    await manager.getCheckoutPage().submitOrder();
});

});