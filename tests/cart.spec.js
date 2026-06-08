const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { InventoryPage } = require('../pages/inventory');
const { CartPage } = require('../pages/cartpage');

test.describe('Cart Tests', () => {

  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart();
    await inventoryPage.clickCartIcon();
    cartPage = new CartPage(page);
  });

  test('Cart should show added item', async ({ page }) => {
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(1);
  });

  test('Remove item from cart', async ({ page }) => {
    await cartPage.removeItem();
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(0);
  });

  test('Checkout button should work', async ({ page }) => {
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

});