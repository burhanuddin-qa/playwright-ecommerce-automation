const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { InventoryPage } = require('../pages/inventory');
const { CartPage } = require('../pages/cartpage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test.describe('Checkout Tests', () => {

  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart();
    await inventoryPage.clickCartIcon();
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
    checkoutPage = new CheckoutPage(page);
  });

  test('Checkout form fills correctly', async ({ page }) => {
    await checkoutPage.fillForm('Burhan', 'Khan', '75000');
    await checkoutPage.continue();
    await expect(page).toHaveURL(/checkout-step-two/);
  });

  test('Order completes successfully', async ({ page }) => {
    await checkoutPage.fillForm('Burhan', 'Khan', '75000');
    await checkoutPage.continue();
    await checkoutPage.finish();
    const msg = await checkoutPage.getConfirmationMessage();
    expect(msg).toContain('Thank you');
  });

});