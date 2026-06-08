class InventoryPage {
    constructor(page){
        this.page = page;
        this.productTitle = page.locator('[data-test="inventory-item-name"]').first();
        this.addToCartButton = page.locator('[data-test^="add-to-cart"]').first();
        this.productImage = page.locator('img[data-test^="inventory-item"]').first();
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
        this.shoppingCartbadge =page.locator('[data-test="shopping-cart-badge"]')
    }

    async getProductTitle(){
        return await this.productTitle.textContent();
    }

    async addToCart(){
        await this.addToCartButton.click();
    }

    async clickCartIcon(){
        await this.cartIcon.click();
    }

    async sortProducts(option){
        await this.sortDropdown.selectOption(option);
    }

    async isProductImageVisible(){
        return await this.productImage.isVisible();
    }

    async getProductImageSrc() {
      return await this.productImage.getAttribute('src');
    }
}

module.exports = {InventoryPage};