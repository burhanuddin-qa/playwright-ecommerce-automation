class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItem = page.locator('[data-test="inventory-item"]');
    this.removeButton = page.locator('[data-test^="remove"]').first();
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async getCartItemCount() {
    return await this.cartItem.count();
  }

  async removeItem() {
    await this.removeButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };