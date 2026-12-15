import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CUSTOMER, PASSWORD, PRODUCTS, USERS } from '../test-data/users';

test.describe('Checkout', () => {
  let checkout: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard, PASSWORD);

    const inventory = new InventoryPage(page);
    await inventory.addToCart(PRODUCTS.backpack);
    await inventory.addToCart(PRODUCTS.bikeLight);
    await inventory.openCart();

    await new CartPage(page).checkout();
    checkout = new CheckoutPage(page);
  });

  test('completes a purchase end to end', async ({ page }) => {
    await checkout.fillCustomerInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
    await checkout.finishButton.click();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
  });

  test('order summary math is correct (items + tax = total)', async () => {
    await checkout.fillCustomerInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);

    const itemsSum = await checkout.getItemPricesSum();
    const subtotal = await checkout.readAmount(checkout.subtotalLabel);
    const tax = await checkout.readAmount(checkout.taxLabel);
    const total = await checkout.readAmount(checkout.totalLabel);

    expect(subtotal).toBe(itemsSum);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  const missingFieldCases = [
    { field: 'first name', data: ['', CUSTOMER.lastName, CUSTOMER.postalCode], error: 'First Name is required' },
    { field: 'last name', data: [CUSTOMER.firstName, '', CUSTOMER.postalCode], error: 'Last Name is required' },
    { field: 'postal code', data: [CUSTOMER.firstName, CUSTOMER.lastName, ''], error: 'Postal Code is required' },
  ];

  for (const { field, data, error } of missingFieldCases) {
    test(`shows an error when ${field} is missing`, async () => {
      const [firstName, lastName, postalCode] = data;
      await checkout.fillCustomerInfo(firstName, lastName, postalCode);

      await expect(checkout.errorMessage).toContainText(error);
    });
  }
});
