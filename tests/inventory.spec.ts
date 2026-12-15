import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { PASSWORD, USERS } from '../test-data/users';

test.describe('Product list and sorting', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard, PASSWORD);
    inventory = new InventoryPage(page);
  });

  test('sorts products by name A to Z', async () => {
    await inventory.sortBy('az');
    const names = await inventory.getNames();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  test('sorts products by name Z to A', async () => {
    await inventory.sortBy('za');
    const names = await inventory.getNames();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('sorts products by price low to high', async () => {
    await inventory.sortBy('lohi');
    const prices = await inventory.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts products by price high to low', async () => {
    await inventory.sortBy('hilo');
    const prices = await inventory.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('every product shows a name and a positive price', async () => {
    const names = await inventory.getNames();
    const prices = await inventory.getPrices();

    expect(names).toHaveLength(6);
    for (const name of names) expect(name.trim()).not.toBe('');
    for (const price of prices) expect(price).toBeGreaterThan(0);
  });
});
