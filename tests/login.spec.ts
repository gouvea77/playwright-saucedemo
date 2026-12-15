import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { PASSWORD, USERS } from '../test-data/users';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('standard user can log in and sees the products page', async ({ page }) => {
    await loginPage.login(USERS.standard, PASSWORD);

    const inventory = new InventoryPage(page);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.title).toHaveText('Products');
    await expect(inventory.items).toHaveCount(6);
  });

  test('locked out user sees a clear error message', async () => {
    await loginPage.login(USERS.lockedOut, PASSWORD);

    await expect(loginPage.errorMessage).toContainText('this user has been locked out');
  });

  test('wrong password is rejected', async ({ page }) => {
    await loginPage.login(USERS.standard, 'wrong_password');

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service',
    );
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('empty username shows a required-field error', async () => {
    await loginPage.login('', PASSWORD);

    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('empty password shows a required-field error', async () => {
    await loginPage.login(USERS.standard, '');

    await expect(loginPage.errorMessage).toContainText('Password is required');
  });

  test('protected page redirects to login when not authenticated', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('You can only access');
  });
});
