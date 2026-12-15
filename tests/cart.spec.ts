import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { PASSWORD, PRODUCTS, USERS } from '../test-data/users';

test.describe('Shopping cart', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard, PASSWORD);
    inventory = new InventoryPage(page);
  });

  test('adding products updates the cart badge', async () => {
    await expect(inventory.cartBadge).toBeHidden();

    await inventory.addToCart(PRODUCTS.backpack);
    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.addToCart(PRODUCTS.bikeLight);
    await expect(inventory.cartBadge).toHaveText('2');
  });

  test('removing a product updates the cart badge', async () => {
    await inventory.addToCart(PRODUCTS.backpack);
    await inventory.addToCart(PRODUCTS.bikeLight);
    await inventory.removeFromCart(PRODUCTS.backpack);

    await expect(inventory.cartBadge).toHaveText('1');
  });

  test('cart page lists exactly the products that were added', async ({ page }) => {
    await inventory.addToCart(PRODUCTS.backpack);
    await inventory.addToCart(PRODUCTS.boltTShirt);
    await inventory.openCart();

    const cart = new CartPage(page);
    await expect(cart.cartItems).toHaveCount(2);
    await expect(cart.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bolt T-Shirt']);
  });

  test('cart content is kept after reloading the page', async ({ page }) => {
    await inventory.addToCart(PRODUCTS.backpack);
    await page.reload();

    await expect(inventory.cartBadge).toHaveText('1');
  });
});
