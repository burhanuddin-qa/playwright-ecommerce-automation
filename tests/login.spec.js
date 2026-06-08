const {expect , test} =require('@playwright/test');
const {LoginPage} = require('../pages/loginPage');

test.describe('Login Tests', () => {

  test('standard_user successfully logs in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });

  test('Lock-out-user fails login' , async({page}) => {

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');
   // const error = await LoginPage.getErrorMessage;
    await expect(await loginPage.getErrorMessage()).toContain('locked out');
  })

  test('performance_glitch_user login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('performance_glitch_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

test('problem_user login ho jaye', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});


});