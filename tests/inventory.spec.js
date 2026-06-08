const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { InventoryPage } = require('../pages/inventory');

test.describe('Inventory Tests', () => {

    let inventoryPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        inventoryPage = new InventoryPage(page);
    });

    test('Page Load correctly', async ({ page }) => {
        await expect(page).toHaveURL(/inventory/)
    });

    test('Product Title should be visible', async () => {
        const PageTitle = await inventoryPage.getProductTitle();
        await expect(PageTitle).toBeTruthy();
    });

    test('Add to Cart button should be functional', async ({ page }) => {
        await inventoryPage.addToCart()
        await expect(inventoryPage.shoppingCartbadge).toBeVisible();
    });

    test('Sort Dropdown works correctly', async ({ page }) => {
        await inventoryPage.sortProducts('za');
        const firstTitle = await inventoryPage.getProductTitle()
        await expect(firstTitle).toContain('Test.allTheThings')
    });

    test('Product Images load correctly', async () => {
        const src = await inventoryPage.getProductImageSrc()
        await expect(src).not.toContain('sl-404');
        await expect(src).toBeTruthy();
    });
    test('problem_user images are broken', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('problem_user', 'secret_sauce');
        const inventoryPage2 = new InventoryPage(page);
        const src = await inventoryPage2.getProductImageSrc();
        expect(src).toContain('sl-404');
    });



});